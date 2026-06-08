from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    
    solved_problems = relationship("SolvedProblem", back_populates="user")

class Topic(Base):
    __tablename__ = "topics"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    order_index = Column(Integer, default=0) # For roadmap order
    
    problems = relationship("Problem", back_populates="topic")

class Problem(Base):
    __tablename__ = "problems"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    difficulty = Column(String) # Easy, Medium, Hard
    link = Column(String) # Optional fallback
    description = Column(String) # Markdown text
    constraints = Column(String) # Constraints
    examples = Column(String) # JSON string of examples
    starter_code = Column(String) # JSON string of language: code
    test_cases = Column(String) # JSON string of test cases
    topic_id = Column(Integer, ForeignKey("topics.id"))
    
    topic = relationship("Topic", back_populates="problems")
    solved_by = relationship("SolvedProblem", back_populates="problem")

class SolvedProblem(Base):
    __tablename__ = "solved_problems"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    problem_id = Column(Integer, ForeignKey("problems.id"))
    
    user = relationship("User", back_populates="solved_problems")
    problem = relationship("Problem", back_populates="solved_by")
