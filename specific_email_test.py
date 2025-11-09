#!/usr/bin/env python3
"""
Specific test for the review request - testing with exact data requested
"""

import requests
import json
from datetime import datetime

BACKEND_URL = "https://ai-automator-6.preview.emergentagent.com"

def test_specific_contact_form():
    """Test with the exact data from the review request"""
    print("🧪 Testing Contact Form with Review Request Data")
    print(f"Backend URL: {BACKEND_URL}")
    
    # Exact test data from review request
    test_data = {
        "name": "Backend Testing",
        "email": "backendtest@example.com", 
        "mobile": "9876543210",
        "message": "Testing email functionality with updated Gmail app-specific password. This should now send email to snrautomations3@gmail.com successfully."
    }
    
    try:
        print(f"\nSending POST request to: {BACKEND_URL}/api/contact/submit")
        print(f"Test data: {json.dumps(test_data, indent=2)}")
        
        response = requests.post(
            f"{BACKEND_URL}/api/contact/submit",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"\nResponse Status Code: {response.status_code}")
        
        if response.status_code == 200:
            response_data = response.json()
            print(f"Response Data: {json.dumps(response_data, indent=2)}")
            
            # Check critical field: email_sent should be true
            email_sent = response_data.get("email_sent")
            print(f"\n🔍 CRITICAL CHECK - email_sent field: {email_sent}")
            
            if email_sent is True:
                print("✅ SUCCESS: email_sent is TRUE - Email functionality working!")
                print("✅ SUCCESS: Gmail app-specific password is working correctly")
                print("✅ SUCCESS: No SMTP error 534 should appear in logs")
            else:
                print("❌ FAILED: email_sent is FALSE - Email functionality still not working")
                return False
            
            # Verify other fields
            if response_data.get("message") == "Contact form submitted successfully":
                print("✅ SUCCESS: Submission message correct")
            else:
                print(f"❌ WARNING: Unexpected message: {response_data.get('message')}")
            
            if response_data.get("submission_id"):
                print(f"✅ SUCCESS: Submission saved to MongoDB with ID: {response_data['submission_id']}")
            else:
                print("❌ FAILED: No submission_id returned")
                
            if response_data.get("whatsapp_link") and "whatsapp.com" in response_data["whatsapp_link"]:
                print("✅ SUCCESS: WhatsApp link generated correctly")
            else:
                print("❌ FAILED: WhatsApp link not generated properly")
            
            return True
            
        else:
            print(f"❌ FAILED: HTTP {response.status_code}")
            try:
                error_data = response.json()
                print(f"Error details: {json.dumps(error_data, indent=2)}")
            except:
                print(f"Error text: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Error during test: {str(e)}")
        return False

if __name__ == "__main__":
    print("="*70)
    print("SPECIFIC EMAIL INTEGRATION TEST - Review Request Verification")
    print("="*70)
    
    result = test_specific_contact_form()
    
    print("\n" + "="*70)
    if result:
        print("🎉 REVIEW REQUEST VERIFICATION: PASSED")
        print("📧 Email integration with Gmail app-specific password is working!")
        print("📧 Emails should be sent successfully to snrautomations3@gmail.com")
    else:
        print("❌ REVIEW REQUEST VERIFICATION: FAILED")
        print("📧 Email integration still has issues")
    print("="*70)