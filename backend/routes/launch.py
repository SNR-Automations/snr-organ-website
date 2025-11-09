from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from datetime import datetime, timezone
from typing import Dict, List
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from database import get_database

router = APIRouter(prefix="/api/launch", tags=["launch"])

class LaunchFlowSubmission(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: str
    flow_type: str  # 'workflow' or 'saas'
    answers: Dict[str, str]

ADMIN_EMAIL = os.getenv("EMAIL_USER", "snrautomations3@gmail.com")

def send_launch_details_email(submission_data: dict):
    """Send launch flow submission details to admin email"""
    try:
        sender_email = os.getenv("EMAIL_USER")
        sender_password = os.getenv("EMAIL_PASSWORD")
        
        if not sender_email or not sender_password:
            print("Email credentials not configured")
            return False
        
        # Create message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f"New Launch Flow Submission - {submission_data['flow_type'].upper()}"
        msg['From'] = sender_email
        msg['To'] = ADMIN_EMAIL
        
        # Format answers
        answers_html = ""
        for question_id, answer in submission_data['answers'].items():
            answers_html += f"""
            <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #FFD700; border-radius: 4px;">
                <p style="margin: 0; font-weight: bold; color: #333;">{question_id.replace('_', ' ').title()}:</p>
                <p style="margin: 5px 0 0 0; color: #666; font-size: 16px;">{answer}</p>
            </div>
            """
        
        # Create HTML email
        html = f"""
        <html>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <div style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); padding: 20px; border-radius: 8px 8px 0 0; margin: -30px -30px 20px -30px;">
                    <h2 style="color: #FFD700; margin: 0; text-align: center;">New Launch Flow Submission</h2>
                    <p style="color: #fff; text-align: center; margin: 10px 0 0 0; text-transform: uppercase;">{submission_data['flow_type']} Flow</p>
                </div>
                
                <div style="padding: 20px 0;">
                    <h3 style="color: #333; border-bottom: 2px solid #FFD700; padding-bottom: 10px;">Contact Information</h3>
                    
                    <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #FFD700; border-radius: 4px;">
                        <p style="margin: 0; font-weight: bold; color: #333;">Name:</p>
                        <p style="margin: 5px 0 0 0; color: #666; font-size: 16px;">{submission_data['name']}</p>
                    </div>
                    
                    <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #FFD700; border-radius: 4px;">
                        <p style="margin: 0; font-weight: bold; color: #333;">Email:</p>
                        <p style="margin: 5px 0 0 0; color: #666; font-size: 16px;">{submission_data['email']}</p>
                    </div>
                    
                    <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #FFD700; border-radius: 4px;">
                        <p style="margin: 0; font-weight: bold; color: #333;">Phone:</p>
                        <p style="margin: 5px 0 0 0; color: #666; font-size: 16px;">{submission_data['phone']}</p>
                    </div>
                    
                    <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #FFD700; border-radius: 4px;">
                        <p style="margin: 0; font-weight: bold; color: #333;">Company:</p>
                        <p style="margin: 5px 0 0 0; color: #666; font-size: 16px;">{submission_data['company']}</p>
                    </div>
                    
                    <h3 style="color: #333; border-bottom: 2px solid #FFD700; padding-bottom: 10px; margin-top: 30px;">Business Details</h3>
                    
                    {answers_html}
                    
                    <div style="margin-top: 30px; padding: 15px; background-color: #fff3cd; border-radius: 4px;">
                        <p style="margin: 0; color: #856404; font-size: 14px;">
                            <strong>Submitted:</strong> {datetime.now().strftime("%B %d, %Y at %I:%M %p")}
                        </p>
                    </div>
                </div>
                
                <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #f0f0f0; text-align: center;">
                    <p style="color: #999; font-size: 12px; margin: 0;">
                        This is an automated message from SNR Automations Launch Flow
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        msg.attach(MIMEText(html, 'html'))
        
        # Send email
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(sender_email, sender_password)
            server.send_message(msg)
        
        print(f"Launch flow details sent to: {ADMIN_EMAIL}")
        return True
    except Exception as e:
        print(f"Email sending failed: {str(e)}")
        return False

@router.post("/submit")
async def submit_launch_flow(submission: LaunchFlowSubmission):
    try:
        db = get_database()
        launch_collection = db["launch_submissions"]
        
        # Save to database
        submission_dict = submission.dict()
        submission_dict["submitted_at"] = datetime.now(timezone.utc)
        submission_dict["status"] = "new"
        
        result = launch_collection.insert_one(submission_dict)
        
        # Send email notification to admin
        email_sent = send_launch_details_email(submission_dict)
        
        return {
            "message": "Launch flow submitted successfully! We'll contact you within 24 hours.",
            "submission_id": str(result.inserted_id),
            "email_sent": email_sent
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/submissions")
async def get_all_submissions():
    """Get all launch flow submissions (for admin)"""
    try:
        db = get_database()
        launch_collection = db["launch_submissions"]
        
        submissions = list(launch_collection.find().sort("submitted_at", -1).limit(50))
        
        # Convert ObjectId to string
        for submission in submissions:
            submission["_id"] = str(submission["_id"])
        
        return {"submissions": submissions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
