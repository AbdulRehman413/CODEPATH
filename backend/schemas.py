from pydantic import BaseModel
from typing import List, Optional

class ProblemBase(BaseModel):
    title: str
    difficulty: str
    link: str
    description: Optional[str] = None
    constraints: Optional[str] = None
    examples: Optional[str] = None
    starter_code: Optional[str] = None
    test_cases: Optional[str] = None

class Problem(ProblemBase):
    id: int
    topic_id: int
    class Config:
        from_attributes = True

class TopicBase(BaseModel):
    name: str
    order_index: int

class Topic(TopicBase):
    id: int
    problems: List[Problem] = []
    class Config:
        from_attributes = True

class UserBase(BaseModel):
    username: str
    email: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    class Config:
        from_attributes = True

class SolvedProblemBase(BaseModel):
    problem_id: int

class SolvedProblem(SolvedProblemBase):
    id: int
    user_id: int
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class ExecuteRequest(BaseModel):
    language: str
    code: str
    test_cases: str # JSON string of test cases

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
