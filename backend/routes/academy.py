from fastapi import APIRouter, HTTPException, UploadFile, File
from datetime import datetime
from models.enrollment import Enrollment, EnrollmentCreate, PaymentVerification
from database import get_database
from bson import ObjectId
import os

router = APIRouter(prefix="/api/academy", tags=["academy"])

UPI_ID = "snrathnadevi-3@okaxis"

@router.post("/enroll")
async def create_enrollment(enrollment: EnrollmentCreate):
    try:
        db = get_database()
        enrollments_collection = db["enrollments"]
        
        # Check if already enrolled
        existing = enrollments_collection.find_one({"user_email": enrollment.email})
        if existing and existing.get("payment_status") == "completed":
            raise HTTPException(status_code=400, detail="Already enrolled in the course")
        
        # Create enrollment
        enrollment_dict = {
            "user_email": enrollment.email,
            "student_name": enrollment.student_name,
            "phone": enrollment.phone,
            "education": enrollment.education,
            "why_join": enrollment.why_join,
            "course_name": "AI & Automation Mastery",
            "course_fee": 499,
            "payment_status": "pending",
            "enrolled_at": datetime.utcnow(),
            "certificate_issued": False,
            "payment_method": "UPI"
        }
        
        result = enrollments_collection.insert_one(enrollment_dict)
        
        return {
            "message": "Enrollment created successfully",
            "enrollment_id": str(result.inserted_id),
            "upi_id": UPI_ID,
            "amount": 499,
            "instructions": f"Please pay ₹499 to UPI ID: {UPI_ID} and share the UTR number"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/verify-payment")
async def verify_payment(payment: PaymentVerification):
    try:
        db = get_database()
        enrollments_collection = db["enrollments"]
        
        # Find enrollment
        enrollment = enrollments_collection.find_one({"_id": ObjectId(payment.enrollment_id)})
        if not enrollment:
            raise HTTPException(status_code=404, detail="Enrollment not found")
        
        # Update payment status
        enrollments_collection.update_one(
            {"_id": ObjectId(payment.enrollment_id)},
            {
                "$set": {
                    "payment_status": "completed",
                    "utr_number": payment.utr_number,
                    "payment_verified_at": datetime.utcnow()
                }
            }
        )
        
        # Generate WhatsApp link
        student_name = enrollment["student_name"]
        whatsapp_link = f"https://api.whatsapp.com/send?phone=918946084672&text=Hi%2C%20I%27m%20{student_name.replace(' ', '%20')}%20and%20I%20just%20completed%20payment%20for%20SNR%20Academy.%20My%20UTR%20number%20is%20{payment.utr_number}"
        
        return {
            "message": "Payment verified successfully",
            "whatsapp_link": whatsapp_link,
            "instructions": "Please join our WhatsApp VIP community using the link provided"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/my-enrollment/{email}")
async def get_my_enrollment(email: str):
    try:
        db = get_database()
        enrollments_collection = db["enrollments"]
        
        enrollment = enrollments_collection.find_one({"user_email": email})
        if not enrollment:
            return {"enrolled": False}
        
        return {
            "enrolled": True,
            "student_name": enrollment["student_name"],
            "course_name": enrollment["course_name"],
            "payment_status": enrollment["payment_status"],
            "certificate_issued": enrollment.get("certificate_issued", False),
            "certificate_url": enrollment.get("certificate_url")
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
