from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class Enrollment(BaseModel):
    user_email: EmailStr
    student_name: str
    phone: str
    education: Optional[str] = None
    why_join: Optional[str] = None
    course_name: str = "AI & Automation Mastery"
    course_fee: int = 499
    payment_status: str = "pending"
    payment_method: Optional[str] = None
    utr_number: Optional[str] = None
    enrolled_at: Optional[datetime] = None
    certificate_issued: bool = False
    certificate_url: Optional[str] = None

class EnrollmentCreate(BaseModel):
    student_name: str
    email: EmailStr
    phone: str
    education: Optional[str] = None
    why_join: Optional[str] = None

class PaymentVerification(BaseModel):
    enrollment_id: str
    utr_number: str
    payment_screenshot: Optional[str] = None
