from fastapi import FastAPI
from database import engine, Base
from routers import auth
import models

#cretae all tables 

Base.metadata.create_all(bind=engine)

app = FastAPI()
app.include_router(auth.router)

@app.get("/")
def root():
    return{"message":"Duracom api is up and about"}
