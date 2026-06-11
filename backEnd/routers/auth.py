from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import User
from schemas import UserCreate,UserResponse,LoginRequest,Token
from passlib.context import CryptContext
from jose import jwt 
import os


router = APIRouter(prefix="/auth",tags=["auth"])

pwd_context = CryptContext(schemes=["bcrypt"],deprecated= "auto")
SECRET_KEY= os.getenv("SECRET_KEY","supersecretkey")
ALGORITHM ="HS256"

@router.post("/register",response_model=UserResponse)
def register(user:UserCreate,db:Session = Depends(get_db)):
    #check if email exists
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    #hash password
    hashed = pwd_context.hash(user.password)

    #create user

    new_user = User(name=user.name,email=user.email,password_hash=hashed,role=user.role)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@router.post("/login",response_model=Token)
def login(credentials: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == credentials.email).first()
    if not user or not pwd_context.verify(credentials.password,user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token= jwt.encode({"sub":user.email,"role":user.role},SECRET_KEY,algorithm=ALGORITHM)
    return{"access_token":token,"token_type":"bearer"}