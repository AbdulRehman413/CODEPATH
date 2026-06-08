from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from typing import List
import requests
import json
import subprocess
import tempfile
import os

import models, schemas, auth
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="DSA Mastery API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, set to specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/register", response_model=schemas.User)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = auth.get_user(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    hashed_password = auth.get_password_hash(user.password)
    new_user = models.User(username=user.username, email=user.email, hashed_password=hashed_password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/token", response_model=schemas.Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = auth.get_user(db, username=form_data.username)
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = auth.create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/users/me", response_model=schemas.User)
def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

@app.get("/topics", response_model=List[schemas.Topic])
def get_topics(db: Session = Depends(get_db)):
    topics = db.query(models.Topic).order_by(models.Topic.order_index).all()
    return topics

@app.get("/topics/{topic_id}/problems", response_model=List[schemas.Problem])
def get_problems_by_topic(topic_id: int, db: Session = Depends(get_db)):
    problems = db.query(models.Problem).filter(models.Problem.topic_id == topic_id).all()
    return problems

@app.get("/users/me/solved", response_model=List[schemas.Problem])
def get_solved_problems(current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(get_db)):
    solved = db.query(models.SolvedProblem).filter(models.SolvedProblem.user_id == current_user.id).all()
    problems = [s.problem for s in solved]
    return problems

@app.post("/users/me/solved/{problem_id}")
def mark_problem_solved(problem_id: int, current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(get_db)):
    existing = db.query(models.SolvedProblem).filter(
        models.SolvedProblem.user_id == current_user.id,
        models.SolvedProblem.problem_id == problem_id
    ).first()
    if existing:
        return {"msg": "Already solved"}
    
    solved = models.SolvedProblem(user_id=current_user.id, problem_id=problem_id)
    db.add(solved)
    db.commit()
    return {"msg": "Marked as solved"}

@app.delete("/users/me/solved/{problem_id}")
def unmark_problem_solved(problem_id: int, current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(get_db)):
    existing = db.query(models.SolvedProblem).filter(
        models.SolvedProblem.user_id == current_user.id,
        models.SolvedProblem.problem_id == problem_id
    ).first()
    if existing:
        db.delete(existing)
        db.commit()
        return {"msg": "Unmarked as solved"}
    return {"msg": "Not found"}

@app.get("/problems/{problem_id}", response_model=schemas.Problem)
def get_problem(problem_id: int, db: Session = Depends(get_db)):
    problem = db.query(models.Problem).filter(models.Problem.id == problem_id).first()
    if not problem:
        raise HTTPException(status_code=404, detail="Problem not found")
    return problem

@app.post("/execute")
def execute_code(req: schemas.ExecuteRequest):
    # Mapping our language names to piston API language and version
    lang_map = {
        "Python": {"language": "python", "version": "3.10.0"},
        "JavaScript": {"language": "javascript", "version": "18.15.0"},
        "C++": {"language": "c++", "version": "10.2.0"},
        "Java": {"language": "java", "version": "15.0.2"},
        "Go": {"language": "go", "version": "1.16.2"}
    }
    
    if req.language not in lang_map:
        raise HTTPException(status_code=400, detail="Unsupported language")
        
    final_code = req.code
    
    if req.language == "Python":
        # Inject Python test runner
        test_runner = f"""
import json, traceback
def __run_tests():
    try:
        sol = Solution()
        methods = [m for m in dir(sol) if not m.startswith('_') and callable(getattr(sol, m))]
        method_name = methods[0] if methods else 'solve'
        func = getattr(sol, method_name)
        
        test_cases_str = r'''{req.test_cases}'''
        test_cases = json.loads(test_cases_str)
        passed = 0
        for i, tc in enumerate(test_cases):
            inputs = tc['input']
            expected = tc['expected']
            ans = func(*inputs) if isinstance(inputs, list) else func(inputs)
            if str(ans) == str(expected):
                print(f"[PASS] Test Case {{i+1}}")
                passed += 1
            else:
                print(f"[FAIL] Test Case {{i+1}}: Expected {{expected}}, Got {{ans}}")
        print(f"\\nResult: {{passed}}/{{len(test_cases)}} Passed")
    except Exception as e:
        traceback.print_exc()

__run_tests()
"""
        final_code += "\n" + test_runner
        
    elif req.language == "JavaScript":
        # Inject JavaScript test runner
        test_runner = f"""
function __run_tests() {{
    try {{
        const sol = new Solution();
        const methods = Object.getOwnPropertyNames(Solution.prototype).filter(m => m !== 'constructor' && typeof sol[m] === 'function');
        const method_name = methods.length > 0 ? methods[0] : 'solve';
        const func = sol[method_name].bind(sol);
        
        const test_cases = {req.test_cases};
        let passed = 0;
        for (let i = 0; i < test_cases.length; i++) {{
            const tc = test_cases[i];
            const inputs = Array.isArray(tc.input) ? tc.input : [tc.input];
            const ans = func(...inputs);
            const expected = tc.expected;
            if (JSON.stringify(ans) === JSON.stringify(expected)) {{
                console.log(`[PASS] Test Case ${{i+1}}`);
                passed++;
            }} else {{
                console.log(`[FAIL] Test Case ${{i+1}}: Expected ${{JSON.stringify(expected)}}, Got ${{JSON.stringify(ans)}}`);
            }}
        }}
        console.log(`\\nResult: ${{passed}}/${{test_cases.length}} Passed`);
    }} catch (e) {{
        console.error("Execution Error:", e);
    }}
}}
__run_tests();
"""
        final_code += "\n" + test_runner
        
    if req.language not in ["Python", "JavaScript"]:
        return {"output": "Local automated testing is currently only supported for Python and JavaScript.", "error": True}
        
    try:
        if req.language == "Python":
            with tempfile.NamedTemporaryFile(suffix=".py", delete=False) as f:
                f.write(final_code.encode("utf-8"))
                temp_name = f.name
            try:
                result = subprocess.run(["python", temp_name], capture_output=True, text=True, timeout=5)
                output = result.stdout + result.stderr
                error = result.returncode != 0
            finally:
                if os.path.exists(temp_name):
                    os.remove(temp_name)
                    
        elif req.language == "JavaScript":
            with tempfile.NamedTemporaryFile(suffix=".js", delete=False) as f:
                f.write(final_code.encode("utf-8"))
                temp_name = f.name
            try:
                result = subprocess.run(["node", temp_name], capture_output=True, text=True, timeout=5)
                output = result.stdout + result.stderr
                error = result.returncode != 0
            finally:
                if os.path.exists(temp_name):
                    os.remove(temp_name)
                    
        return {"output": output, "error": error}
        
    except subprocess.TimeoutExpired:
        return {"output": "Execution timed out (5s limit)", "error": True}
    except Exception as e:
        return {"output": f"Internal execution error: {str(e)}", "error": True}

import httpx

SYSTEM_PROMPT = """You are an expert Data Structures and Algorithms (DSA) tutor. 
Your ONLY purpose is to help users learn about Data Structures, Algorithms, time complexity, and coding problem solving.
If a user asks about anything unrelated to DSA, you MUST politely decline and steer the conversation back to DSA.
IMPORTANT: Keep your answers concise, well-structured, and to the point. Provide the most important data and clear code snippets without giving overly deep, extensive, or drawn-out explanations unless specifically asked.
CRITICAL FORMATTING RULES:
- ALWAYS use markdown headings (## or ###) for sections.
- ALWAYS use bulleted lists (- item) or numbered lists (1. item) when listing points. Do not just use newlines.
- ALWAYS wrap code in triple backticks with the language specified."""

@app.post("/api/chat")
async def chat_with_ai(chat_req: schemas.ChatRequest):
    ollama_messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    for msg in chat_req.messages:
        ollama_messages.append({"role": msg.role, "content": msg.content})

    payload = {
        "model": "llama3.2:3b",
        "messages": ollama_messages,
        "stream": False
    }

    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post("http://localhost:11434/api/chat", json=payload)
            response.raise_for_status()
            data = response.json()
            reply = data.get("message", {}).get("content", "Sorry, I could not process that.")
            return {"reply": reply}
    except Exception as e:
        print(f"Ollama Error: {e}")
        raise HTTPException(status_code=500, detail="Failed to communicate with AI assistant. Ensure Ollama is running locally.")

