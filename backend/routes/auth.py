from fastapi import APIRouter, HTTPException, Depends, Response, Cookie, Request
from fastapi.responses import RedirectResponse
from passlib.context import CryptContext
from datetime import datetime, timedelta, timezone
from typing import Optional
import os
import secrets
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import requests

from models.user import (
    User, UserSignup, UserLogin, UserResponse, 
    PasswordResetRequest, PasswordReset, UserSession
)
from database import get_database

router = APIRouter(prefix="/api/auth", tags=["authentication"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Email configuration
ADMIN_EMAIL = os.getenv("EMAIL_USER", "snrautomations3@gmail.com")
FRONTEND_URL = os.getenv("FRONTEND_URL", "https://ai-automator-6.preview.emergentagent.com")

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def generate_verification_token():
    return secrets.token_urlsafe(32)

def send_verification_email(email: str, name: str, token: str):
    """Send email verification link"""
    try:
        sender_email = os.getenv("EMAIL_USER")
        sender_password = os.getenv("EMAIL_PASSWORD")
        
        if not sender_email or not sender_password:
            print("Email credentials not configured")
            return False
        
        verification_link = f"{FRONTEND_URL}/verify-email?token={token}"
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = "Verify Your SNR Automations Account"
        msg['From'] = sender_email
        msg['To'] = email
        
        html = f"""
        <html>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px;">
                <div style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); padding: 20px; border-radius: 8px; margin: -30px -30px 20px -30px;">
                    <h2 style="color: #FFD700; margin: 0; text-align: center;">Welcome to SNR Automations!</h2>
                </div>
                
                <p>Hi {name},</p>
                <p>Thank you for signing up! Please verify your email address to access your account.</p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="{verification_link}" style="background-color: #FFD700; color: #1a1a1a; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">Verify Email</a>
                </div>
                
                <p style="color: #666; font-size: 14px;">If the button doesn't work, copy and paste this link:</p>
                <p style="color: #666; font-size: 12px; word-break: break-all;">{verification_link}</p>
                
                <p style="color: #999; font-size: 12px; margin-top: 30px;">This link will expire in 24 hours.</p>
            </div>
        </body>
        </html>
        """
        
        msg.attach(MIMEText(html, 'html'))
        
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(sender_email, sender_password)
            server.send_message(msg)
        
        print(f"Verification email sent to: {email}")
        return True
    except Exception as e:
        print(f"Failed to send verification email: {str(e)}")
        return False

def send_password_reset_email(email: str, name: str, token: str):
    """Send password reset link"""
    try:
        sender_email = os.getenv("EMAIL_USER")
        sender_password = os.getenv("EMAIL_PASSWORD")
        
        if not sender_email or not sender_password:
            print("Email credentials not configured")
            return False
        
        reset_link = f"{FRONTEND_URL}/reset-password?token={token}"
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = "Reset Your SNR Automations Password"
        msg['From'] = sender_email
        msg['To'] = email
        
        html = f"""
        <html>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px;">
                <div style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); padding: 20px; border-radius: 8px; margin: -30px -30px 20px -30px;">
                    <h2 style="color: #FFD700; margin: 0; text-align: center;">Password Reset Request</h2>
                </div>
                
                <p>Hi {name},</p>
                <p>We received a request to reset your password. Click the button below to create a new password:</p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="{reset_link}" style="background-color: #FFD700; color: #1a1a1a; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">Reset Password</a>
                </div>
                
                <p style="color: #666; font-size: 14px;">If the button doesn't work, copy and paste this link:</p>
                <p style="color: #666; font-size: 12px; word-break: break-all;">{reset_link}</p>
                
                <p style="color: #999; font-size: 12px; margin-top: 30px;">This link will expire in 1 hour. If you didn't request this, please ignore this email.</p>
            </div>
        </body>
        </html>
        """
        
        msg.attach(MIMEText(html, 'html'))
        
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(sender_email, sender_password)
            server.send_message(msg)
        
        print(f"Password reset email sent to: {email}")
        return True
    except Exception as e:
        print(f"Failed to send password reset email: {str(e)}")
        return False

async def get_current_user(request: Request) -> Optional[User]:
    """Get current user from session token (cookie or header)"""
    db = get_database()
    
    # Try cookie first
    session_token = request.cookies.get("session_token")
    
    # Fallback to Authorization header
    if not session_token:
        auth_header = request.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            session_token = auth_header.replace("Bearer ", "")
    
    if not session_token:
        return None
    
    # Find session
    session = db.user_sessions.find_one({
        "session_token": session_token,
        "expires_at": {"$gt": datetime.now(timezone.utc)}
    })
    
    if not session:
        return None
    
    # Find user
    user_doc = db.users.find_one({"_id": session["user_id"]})
    if not user_doc:
        return None
    
    user_doc["id"] = user_doc.pop("_id")
    return User(**user_doc)

# Email/Password Signup
@router.post("/signup")
async def signup(user_data: UserSignup):
    try:
        db = get_database()
        
        # Check if user exists
        existing_user = db.users.find_one({"email": user_data.email})
        if existing_user:
            raise HTTPException(status_code=400, detail="Email already registered")
        
        # Create user
        user_id = f"user_{secrets.token_hex(8)}"
        hashed_password = get_password_hash(user_data.password)
        verification_token = generate_verification_token()
        
        # Admin check - snrautomations3@gmail.com is admin
        is_admin = user_data.email.lower() == "snrautomations3@gmail.com"
        
        user_dict = {
            "_id": user_id,
            "email": user_data.email,
            "name": user_data.name,
            "phone": user_data.phone,
            "hashed_password": hashed_password,
            "auth_provider": "email",
            "is_verified": False,
            "is_paid": False,
            "is_admin": is_admin,
            "created_at": datetime.now(timezone.utc),
            "verification_token": verification_token,
            "verification_expires": datetime.now(timezone.utc) + timedelta(hours=24)
        }
        
        db.users.insert_one(user_dict)
        
        # Send verification email
        send_verification_email(user_data.email, user_data.name, verification_token)
        
        return {
            "message": "Account created successfully. Please check your email to verify your account.",
            "user_id": user_id
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Email/Password Login
@router.post("/login")
async def login(credentials: UserLogin, response: Response):
    try:
        db = get_database()
        
        # Find user
        user = db.users.find_one({"email": credentials.email})
        if not user or not user.get("hashed_password"):
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Verify password
        if not verify_password(credentials.password, user["hashed_password"]):
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Check if verified
        if not user.get("is_verified", False):
            raise HTTPException(status_code=403, detail="Please verify your email before logging in")
        
        # Create session
        session_token = secrets.token_urlsafe(32)
        session = {
            "user_id": user["_id"],
            "session_token": session_token,
            "expires_at": datetime.now(timezone.utc) + timedelta(days=7),
            "created_at": datetime.now(timezone.utc)
        }
        db.user_sessions.insert_one(session)
        
        # Set cookie
        response.set_cookie(
            key="session_token",
            value=session_token,
            httponly=True,
            secure=True,
            samesite="none",
            max_age=7 * 24 * 60 * 60,  # 7 days
            path="/"
        )
        
        return {
            "message": "Login successful",
            "session_token": session_token,
            "user": {
                "id": user["_id"],
                "email": user["email"],
                "name": user["name"],
                "is_paid": user.get("is_paid", False),
                "is_admin": user.get("is_admin", False)
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Verify Email
@router.get("/verify-email")
async def verify_email(token: str):
    try:
        db = get_database()
        
        user = db.users.find_one({
            "verification_token": token,
            "verification_expires": {"$gt": datetime.now(timezone.utc)}
        })
        
        if not user:
            raise HTTPException(status_code=400, detail="Invalid or expired verification link")
        
        # Update user
        db.users.update_one(
            {"_id": user["_id"]},
            {
                "$set": {"is_verified": True},
                "$unset": {"verification_token": "", "verification_expires": ""}
            }
        )
        
        return {"message": "Email verified successfully. You can now log in."}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Request Password Reset
@router.post("/forgot-password")
async def forgot_password(request: PasswordResetRequest):
    try:
        db = get_database()
        
        user = db.users.find_one({"email": request.email})
        if not user:
            # Don't reveal if email exists
            return {"message": "If the email exists, a reset link has been sent."}
        
        # Generate reset token
        reset_token = generate_verification_token()
        
        db.users.update_one(
            {"_id": user["_id"]},
            {
                "$set": {
                    "reset_token": reset_token,
                    "reset_expires": datetime.now(timezone.utc) + timedelta(hours=1)
                }
            }
        )
        
        # Send email
        send_password_reset_email(request.email, user["name"], reset_token)
        
        return {"message": "If the email exists, a reset link has been sent."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Reset Password
@router.post("/reset-password")
async def reset_password(reset_data: PasswordReset):
    try:
        db = get_database()
        
        user = db.users.find_one({
            "reset_token": reset_data.token,
            "reset_expires": {"$gt": datetime.now(timezone.utc)}
        })
        
        if not user:
            raise HTTPException(status_code=400, detail="Invalid or expired reset link")
        
        # Update password
        hashed_password = get_password_hash(reset_data.new_password)
        db.users.update_one(
            {"_id": user["_id"]},
            {
                "$set": {"hashed_password": hashed_password},
                "$unset": {"reset_token": "", "reset_expires": ""}
            }
        )
        
        return {"message": "Password reset successfully. You can now log in."}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Google OAuth - Session Data Processing
@router.get("/session-data")
async def process_session_data(request: Request, response: Response):
    """Process session_id from Emergent Google Auth"""
    try:
        session_id = request.headers.get("X-Session-ID")
        if not session_id:
            raise HTTPException(status_code=400, detail="Session ID required")
        
        # Get user data from Emergent Auth
        auth_response = requests.get(
            "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
            headers={"X-Session-ID": session_id},
            timeout=10
        )
        
        if auth_response.status_code != 200:
            raise HTTPException(status_code=401, detail="Invalid session")
        
        user_data = auth_response.json()
        
        db = get_database()
        
        # Check if user exists
        user = db.users.find_one({"email": user_data["email"]})
        
        if not user:
            # Create new user
            user_id = f"user_{secrets.token_hex(8)}"
            
            # Admin check - snrautomations3@gmail.com is admin
            is_admin = user_data["email"].lower() == "snrautomations3@gmail.com"
            
            user_doc = {
                "_id": user_id,
                "email": user_data["email"],
                "name": user_data["name"],
                "picture": user_data.get("picture"),
                "auth_provider": "google",
                "is_verified": True,  # Google accounts are pre-verified
                "is_paid": False,
                "is_admin": is_admin,
                "created_at": datetime.now(timezone.utc)
            }
            db.users.insert_one(user_doc)
            user = user_doc
        
        # Create session
        session_token = user_data["session_token"]
        session = {
            "user_id": user["_id"],
            "session_token": session_token,
            "expires_at": datetime.now(timezone.utc) + timedelta(days=7),
            "created_at": datetime.now(timezone.utc)
        }
        db.user_sessions.insert_one(session)
        
        # Set cookie
        response.set_cookie(
            key="session_token",
            value=session_token,
            httponly=True,
            secure=True,
            samesite="none",
            max_age=7 * 24 * 60 * 60,
            path="/"
        )
        
        return {
            "message": "Login successful",
            "session_token": session_token,
            "user": {
                "id": user["_id"],
                "email": user["email"],
                "name": user["name"],
                "picture": user.get("picture"),
                "is_paid": user.get("is_paid", False),
                "is_admin": user.get("is_admin", False)
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Get Current User
@router.get("/me", response_model=UserResponse)
async def get_me(request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return UserResponse(
        id=user.id,
        email=user.email,
        name=user.name,
        phone=user.phone,
        picture=user.picture,
        is_verified=user.is_verified,
        is_paid=user.is_paid,
        is_admin=user.is_admin,
        auth_provider=user.auth_provider
    )

# Logout
@router.post("/logout")
async def logout(request: Request, response: Response):
    try:
        session_token = request.cookies.get("session_token")
        if session_token:
            db = get_database()
            db.user_sessions.delete_one({"session_token": session_token})
        
        response.delete_cookie("session_token", path="/")
        return {"message": "Logged out successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
