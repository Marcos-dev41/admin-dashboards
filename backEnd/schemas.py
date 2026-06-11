from pydantic import BaseModel

class UserCreate(BaseModel):
    name : str
    email : str
    password : str
    role : str="customer"
class UserResponse(BaseModel):
    id: int
    name: str
    email :str
    role :str

    class config:
        from_attributes = True

class LoginRequest(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str