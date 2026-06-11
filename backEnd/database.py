from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

import os

load_dotenv()

password = os.getenv('DB_PASSWORD')

DATABASE_URL = f"postgresql://postgres:{password}@localhost:5432/duracom"

engine = create_engine(DATABASE_URL)
SessionLocal =  sessionmaker(autocommit=False, autoflush= False, bind=engine)
Base = declarative_base()


def get_db():
    db= SessionLocal()
    try:
        yield db
    finally:
        db.close()