from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from datetime import datetime
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from database import get_database

router = APIRouter(prefix="/api/contact", tags=["contact"])

class ContactForm(BaseModel):
    name: str
    email: EmailStr
    mobile: str
    message: str

ADMIN_EMAIL = "snrautomations3@gmail.com"

def send_email_notification(contact_data: dict):
    """Send email notification to admin"""
    try:
        # Email configuration - using Gmail SMTP
        # For production, you should use app-specific password or email service like SendGrid
        sender_email = os.getenv("EMAIL_USER", "noreply@snrautomations.com")
        
        # Create message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f"New Contact Form Submission from {contact_data['name']}"
        msg['From'] = sender_email
        msg['To'] = ADMIN_EMAIL
        
        # Create HTML email
        html = f"""
        <html>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <div style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); padding: 20px; border-radius: 8px 8px 0 0; margin: -30px -30px 20px -30px;">
                    <h2 style="color: #FFD700; margin: 0; text-align: center;">New Contact Form Submission</h2>
                </div>
                
                <div style="padding: 20px 0;">
                    <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #FFD700; border-radius: 4px;">
                        <p style="margin: 0; font-weight: bold; color: #333;">Name:</p>
                        <p style="margin: 5px 0 0 0; color: #666; font-size: 16px;">{contact_data['name']}</p>
                    </div>
                    
                    <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #FFD700; border-radius: 4px;">
                        <p style="margin: 0; font-weight: bold; color: #333;">Email:</p>
                        <p style="margin: 5px 0 0 0; color: #666; font-size: 16px;">{contact_data['email']}</p>
                    </div>
                    
                    <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #FFD700; border-radius: 4px;">
                        <p style="margin: 0; font-weight: bold; color: #333;">Phone:</p>
                        <p style="margin: 5px 0 0 0; color: #666; font-size: 16px;">{contact_data['mobile']}</p>
                    </div>
                    
                    <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #FFD700; border-radius: 4px;">
                        <p style="margin: 0; font-weight: bold; color: #333;">Message:</p>
                        <p style="margin: 5px 0 0 0; color: #666; font-size: 16px; white-space: pre-wrap;">{contact_data['message']}</p>
                    </div>
                    
                    <div style="margin-top: 20px; padding: 15px; background-color: #fff3cd; border-radius: 4px;">
                        <p style="margin: 0; color: #856404; font-size: 14px;">
                            <strong>Submitted:</strong> {datetime.now().strftime("%B %d, %Y at %I:%M %p")}
                        </p>
                    </div>
                </div>
                
                <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #f0f0f0; text-align: center;">
                    <p style="color: #999; font-size: 12px; margin: 0;">
                        This is an automated message from SNR Automations contact form
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        msg.attach(MIMEText(html, 'html'))
        
        # Send email via Gmail SMTP
        smtp_server = "smtp.gmail.com"
        smtp_port = 587
        smtp_user = os.getenv("EMAIL_USER")
        smtp_password = os.getenv("EMAIL_PASSWORD")
        
        if not smtp_user or not smtp_password:
            print("Email credentials not configured")
            return False
        
        with smtplib.SMTP(smtp_server, smtp_port) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)
        
        print(f"Email sent successfully to: {ADMIN_EMAIL}")
        return True
    except Exception as e:
        print(f"Email sending failed: {str(e)}")
        return False

@router.post("/submit")
async def submit_contact_form(contact: ContactForm):
    try:
        db = get_database()
        contacts_collection = db["contact_submissions"]
        
        # Save to database
        contact_dict = contact.dict()
        contact_dict["submitted_at"] = datetime.utcnow()
        contact_dict["status"] = "new"
        
        result = contacts_collection.insert_one(contact_dict)
        
        # Send email notification
        email_sent = send_email_notification(contact_dict)
        
        # Generate WhatsApp link
        whatsapp_message = f"New Contact Form Submission:%0A%0AName: {contact.name}%0AEmail: {contact.email}%0APhone: {contact.mobile}%0AMessage: {contact.message}"
        whatsapp_link = f"https://api.whatsapp.com/send?phone=918946084672&text={whatsapp_message}"
        
        return {
            "message": "Contact form submitted successfully",
            "submission_id": str(result.inserted_id),
            "email_sent": email_sent,
            "whatsapp_link": whatsapp_link
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/submissions")
async def get_all_submissions():
    """Get all contact form submissions (for admin)"""
    try:
        db = get_database()
        contacts_collection = db["contact_submissions"]
        
        submissions = list(contacts_collection.find().sort("submitted_at", -1).limit(50))
        
        # Convert ObjectId to string
        for submission in submissions:
            submission["_id"] = str(submission["_id"])
        
        return {"submissions": submissions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
