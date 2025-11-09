from fastapi import APIRouter, HTTPException
from PIL import Image, ImageDraw, ImageFont
from datetime import datetime
import io
import base64
from database import get_database
from bson import ObjectId

router = APIRouter(prefix="/api/certificate", tags=["certificate"])

@router.post("/generate/{enrollment_id}")
async def generate_certificate(enrollment_id: str):
    try:
        db = get_database()
        enrollments_collection = db["enrollments"]
        
        # Get enrollment
        enrollment = enrollments_collection.find_one({"_id": ObjectId(enrollment_id)})
        if not enrollment:
            raise HTTPException(status_code=404, detail="Enrollment not found")
        
        if enrollment.get("payment_status") != "completed":
            raise HTTPException(status_code=400, detail="Payment not completed")
        
        # Certificate already generated
        if enrollment.get("certificate_issued"):
            return {
                "message": "Certificate already generated",
                "certificate_url": enrollment.get("certificate_url")
            }
        
        # Generate certificate
        student_name = enrollment["student_name"]
        course_name = enrollment["course_name"]
        completion_date = datetime.now().strftime("%d %B %Y")
        
        # Create certificate image (simplified version - you can enhance this)
        width, height = 1200, 900
        img = Image.new('RGB', (width, height), color='#1a1a1a')
        draw = ImageDraw.Draw(img)
        
        # Add text (using default font for now)
        try:
            title_font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 60)
            name_font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 80)
            text_font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 30)
        except:
            title_font = ImageFont.load_default()
            name_font = ImageFont.load_default()
            text_font = ImageFont.load_default()
        
        # Draw gold border
        draw.rectangle([(20, 20), (width-20, height-20)], outline='#FFD700', width=10)
        draw.rectangle([(30, 30), (width-30, height-30)], outline='#FFD700', width=3)
        
        # Title
        title = "SNR ACADEMY"
        draw.text((width//2, 100), title, font=title_font, fill='#FFD700', anchor='mm')
        
        # Certificate of Completion
        subtitle = "CERTIFICATE OF COMPLETION"
        draw.text((width//2, 170), subtitle, font=text_font, fill='white', anchor='mm')
        
        # Presented to
        draw.text((width//2, 250), "THIS CERTIFICATE IS PRESENTED TO", font=text_font, fill='white', anchor='mm')
        
        # Student name
        draw.text((width//2, 350), student_name.upper(), font=name_font, fill='#FFD700', anchor='mm')
        
        # Course description
        desc = f"has successfully completed the 5 hours of {course_name}"
        draw.text((width//2, 480), desc, font=text_font, fill='white', anchor='mm')
        draw.text((width//2, 530), f"Course conducted by SNR ACADEMY on", font=text_font, fill='white', anchor='mm')
        
        # Date
        draw.text((width//2, 600), completion_date, font=text_font, fill='#FFD700', anchor='mm')
        
        # Signature
        draw.text((width//2, 750), "S N RATHNADEVI", font=text_font, fill='white', anchor='mm')
        draw.text((width//2, 790), "FOUNDER & CEO", font=text_font, fill='#FFD700', anchor='mm')
        
        # Save to bytes
        img_byte_arr = io.BytesIO()
        img.save(img_byte_arr, format='JPEG', quality=95)
        img_byte_arr = img_byte_arr.getvalue()
        
        # Convert to base64
        img_base64 = base64.b64encode(img_byte_arr).decode('utf-8')
        certificate_data_url = f"data:image/jpeg;base64,{img_base64}"
        
        # Update enrollment
        enrollments_collection.update_one(
            {"_id": ObjectId(enrollment_id)},
            {
                "$set": {
                    "certificate_issued": True,
                    "certificate_url": certificate_data_url,
                    "certificate_issued_at": datetime.utcnow()
                }
            }
        )
        
        return {
            "message": "Certificate generated successfully",
            "certificate_url": certificate_data_url
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/download/{enrollment_id}")
async def download_certificate(enrollment_id: str):
    try:
        db = get_database()
        enrollments_collection = db["enrollments"]
        
        enrollment = enrollments_collection.find_one({"_id": ObjectId(enrollment_id)})
        if not enrollment:
            raise HTTPException(status_code=404, detail="Enrollment not found")
        
        if not enrollment.get("certificate_issued"):
            raise HTTPException(status_code=400, detail="Certificate not yet generated")
        
        return {
            "certificate_url": enrollment.get("certificate_url")
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
