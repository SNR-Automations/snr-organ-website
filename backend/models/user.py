from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime

class User(BaseModel):
    id: str = Field(alias="_id")
    email: EmailStr
    name: str
    phone: Optional[str] = None
    picture: Optional[str] = None
    auth_provider: str = "email"  # email, google, facebook
    hashed_password: Optional[str] = None
    is_verified: bool = False
    is_paid: bool = False  # For LMS access control
    is_admin: bool = False  # Admin access
    created_at: datetime
    
    class Config:
        populate_by_name = True
        json_encoders = {datetime: lambda v: v.isoformat()}

class UserSignup(BaseModel):
    email: EmailStr
    name: str
    phone: Optional[str] = None
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    email: EmailStr
    name: str
    phone: Optional[str] = None
    picture: Optional[str] = None
    is_verified: bool
    is_paid: bool
    is_admin: bool
    auth_provider: str

class PasswordResetRequest(BaseModel):
    email: EmailStr

class PasswordReset(BaseModel):
    token: str
    new_password: str

class UserSession(BaseModel):
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime
