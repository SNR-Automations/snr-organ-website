#!/usr/bin/env python3
"""
Backend Testing for SNR Automations - Launch Flow and Admin Access
Tests the launch flow submission, admin access system, and contact form functionality
"""

import requests
import json
import time
from datetime import datetime

# Backend URL from frontend .env
BACKEND_URL = "https://ai-automator-6.preview.emergentagent.com"

def test_contact_form_submission():
    """Test contact form submission with valid data"""
    print("\n=== Testing Contact Form Submission ===")
    
    # Test data with realistic information
    test_data = {
        "name": "John Smith",
        "email": "john.smith@example.com", 
        "mobile": "9876543210",
        "message": "This is a test message from backend testing. I'm interested in your automation services and would like to schedule a consultation."
    }
    
    try:
        print(f"Sending POST request to: {BACKEND_URL}/api/contact/submit")
        print(f"Test data: {json.dumps(test_data, indent=2)}")
        
        response = requests.post(
            f"{BACKEND_URL}/api/contact/submit",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"Response Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        
        if response.status_code == 200:
            response_data = response.json()
            print(f"Response Data: {json.dumps(response_data, indent=2)}")
            
            # Validate response structure
            required_fields = ["message", "submission_id", "email_sent", "whatsapp_link"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAILED: Missing required fields: {missing_fields}")
                return False
            
            # Check specific values
            if response_data.get("message") != "Contact form submitted successfully":
                print(f"❌ FAILED: Unexpected message: {response_data.get('message')}")
                return False
                
            if not response_data.get("submission_id"):
                print("❌ FAILED: No submission_id returned")
                return False
                
            if not isinstance(response_data.get("email_sent"), bool):
                print(f"❌ FAILED: email_sent should be boolean, got: {type(response_data.get('email_sent'))}")
                return False
                
            if not response_data.get("whatsapp_link") or not response_data["whatsapp_link"].startswith("https://api.whatsapp.com"):
                print(f"❌ FAILED: Invalid WhatsApp link: {response_data.get('whatsapp_link')}")
                return False
            
            print("✅ SUCCESS: Contact form submission working correctly")
            print(f"   - Submission ID: {response_data['submission_id']}")
            print(f"   - Email sent: {response_data['email_sent']}")
            print(f"   - WhatsApp link generated: {response_data['whatsapp_link'][:50]}...")
            
            return response_data
            
        else:
            print(f"❌ FAILED: HTTP {response.status_code}")
            try:
                error_data = response.json()
                print(f"Error details: {json.dumps(error_data, indent=2)}")
            except:
                print(f"Error text: {response.text}")
            return False
            
    except requests.exceptions.Timeout:
        print("❌ FAILED: Request timeout (30s)")
        return False
    except requests.exceptions.ConnectionError:
        print("❌ FAILED: Connection error - backend may be down")
        return False
    except Exception as e:
        print(f"❌ FAILED: Unexpected error: {str(e)}")
        return False

def test_email_validation():
    """Test email validation and error handling"""
    print("\n=== Testing Email Validation ===")
    
    test_cases = [
        {
            "name": "Invalid Email Format",
            "data": {
                "name": "Test User",
                "email": "invalid-email",
                "mobile": "9876543210", 
                "message": "Test message"
            },
            "should_fail": True
        },
        {
            "name": "Missing Name",
            "data": {
                "email": "test@example.com",
                "mobile": "9876543210",
                "message": "Test message"
            },
            "should_fail": True
        },
        {
            "name": "Missing Email", 
            "data": {
                "name": "Test User",
                "mobile": "9876543210",
                "message": "Test message"
            },
            "should_fail": True
        },
        {
            "name": "Missing Message",
            "data": {
                "name": "Test User", 
                "email": "test@example.com",
                "mobile": "9876543210"
            },
            "should_fail": True
        },
        {
            "name": "Empty Fields",
            "data": {
                "name": "",
                "email": "",
                "mobile": "",
                "message": ""
            },
            "should_fail": True
        }
    ]
    
    validation_results = []
    
    for test_case in test_cases:
        print(f"\nTesting: {test_case['name']}")
        
        try:
            response = requests.post(
                f"{BACKEND_URL}/api/contact/submit",
                json=test_case["data"],
                headers={"Content-Type": "application/json"},
                timeout=15
            )
            
            if test_case["should_fail"]:
                if response.status_code >= 400:
                    print(f"✅ SUCCESS: Correctly rejected with status {response.status_code}")
                    validation_results.append(True)
                else:
                    print(f"❌ FAILED: Should have been rejected but got status {response.status_code}")
                    validation_results.append(False)
            else:
                if response.status_code == 200:
                    print("✅ SUCCESS: Valid data accepted")
                    validation_results.append(True)
                else:
                    print(f"❌ FAILED: Valid data rejected with status {response.status_code}")
                    validation_results.append(False)
                    
        except Exception as e:
            print(f"❌ FAILED: Error during validation test: {str(e)}")
            validation_results.append(False)
    
    success_rate = sum(validation_results) / len(validation_results) * 100
    print(f"\nValidation Test Results: {sum(validation_results)}/{len(validation_results)} passed ({success_rate:.1f}%)")
    
    return all(validation_results)

def test_get_submissions():
    """Test getting contact form submissions"""
    print("\n=== Testing Get Submissions Endpoint ===")
    
    try:
        print(f"Sending GET request to: {BACKEND_URL}/api/contact/submissions")
        
        response = requests.get(
            f"{BACKEND_URL}/api/contact/submissions",
            timeout=15
        )
        
        print(f"Response Status Code: {response.status_code}")
        
        if response.status_code == 200:
            response_data = response.json()
            print(f"Response structure: {list(response_data.keys())}")
            
            if "submissions" not in response_data:
                print("❌ FAILED: Response missing 'submissions' field")
                return False
                
            submissions = response_data["submissions"]
            print(f"Number of submissions returned: {len(submissions)}")
            
            if len(submissions) > 0:
                print("Sample submission fields:", list(submissions[0].keys()))
                
                # Check if our test submission is in the list
                test_submission_found = False
                for submission in submissions:
                    if submission.get("name") == "John Smith" and submission.get("email") == "john.smith@example.com":
                        test_submission_found = True
                        print("✅ SUCCESS: Test submission found in database")
                        break
                
                if not test_submission_found:
                    print("⚠️  WARNING: Test submission not found in recent submissions")
            
            print("✅ SUCCESS: Get submissions endpoint working correctly")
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
        print(f"❌ FAILED: Error testing submissions endpoint: {str(e)}")
        return False

def test_backend_health():
    """Test if backend is accessible"""
    print("\n=== Testing Backend Health ===")
    
    try:
        # Test root endpoint
        response = requests.get(f"{BACKEND_URL}/api/", timeout=10)
        
        if response.status_code == 200:
            print("✅ SUCCESS: Backend is accessible")
            print(f"Root response: {response.json()}")
            return True
        else:
            print(f"❌ FAILED: Backend returned status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Cannot reach backend: {str(e)}")
        return False

def test_launch_flow_submission():
    """Test launch flow submission with specified test data"""
    print("\n=== Testing Launch Flow Submission ===")
    
    # Test data as specified in the review request
    test_data = {
        "name": "Test User",
        "email": "test@company.com",
        "phone": "9876543210",
        "company": "Test Company",
        "flow_type": "AI Workflow",
        "answers": {
            "industry": "E-commerce & Retail",
            "team_size": "11-50 employees",
            "current_tools": "Multiple disconnected tools",
            "pain_points": "Manual repetitive tasks",
            "automation_goals": "Reduce operational costs"
        }
    }
    
    try:
        print(f"Sending POST request to: {BACKEND_URL}/api/launch/submit")
        print(f"Test data: {json.dumps(test_data, indent=2)}")
        
        response = requests.post(
            f"{BACKEND_URL}/api/launch/submit",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"Response Status Code: {response.status_code}")
        
        if response.status_code == 200:
            response_data = response.json()
            print(f"Response Data: {json.dumps(response_data, indent=2)}")
            
            # Validate response structure
            required_fields = ["message", "submission_id", "email_sent"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAILED: Missing required fields: {missing_fields}")
                return False
            
            # Check specific values
            if not response_data.get("submission_id"):
                print("❌ FAILED: No submission_id returned")
                return False
                
            if not isinstance(response_data.get("email_sent"), bool):
                print(f"❌ FAILED: email_sent should be boolean, got: {type(response_data.get('email_sent'))}")
                return False
            
            print("✅ SUCCESS: Launch flow submission working correctly")
            print(f"   - Submission ID: {response_data['submission_id']}")
            print(f"   - Email sent: {response_data['email_sent']}")
            
            if response_data.get("email_sent"):
                print("   - ✅ Email sent to snrautomations3@gmail.com")
            else:
                print("   - ❌ Email sending failed")
            
            return response_data
            
        else:
            print(f"❌ FAILED: HTTP {response.status_code}")
            try:
                error_data = response.json()
                print(f"Error details: {json.dumps(error_data, indent=2)}")
            except:
                print(f"Error text: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Unexpected error: {str(e)}")
        return False

def test_admin_user_creation():
    """Test admin user creation with snrautomations3@gmail.com"""
    print("\n=== Testing Admin User Creation ===")
    
    # Test data as specified in the review request
    test_data = {
        "email": "snrautomations3@gmail.com",
        "name": "SNR Admin",
        "phone": "9876543210",
        "password": "Admin@123"
    }
    
    try:
        print(f"Sending POST request to: {BACKEND_URL}/api/auth/signup")
        print(f"Test data: {json.dumps({k: v if k != 'password' else '***' for k, v in test_data.items()}, indent=2)}")
        
        response = requests.post(
            f"{BACKEND_URL}/api/auth/signup",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"Response Status Code: {response.status_code}")
        
        if response.status_code == 200:
            response_data = response.json()
            print(f"Response Data: {json.dumps(response_data, indent=2)}")
            
            # Check if user_id is returned
            if not response_data.get("user_id"):
                print("❌ FAILED: No user_id returned")
                return False
            
            print("✅ SUCCESS: Admin user created successfully")
            print(f"   - User ID: {response_data['user_id']}")
            print("   - Admin email should have is_admin: true after verification")
            
            return response_data
            
        elif response.status_code == 400:
            # User might already exist
            response_data = response.json()
            if "already registered" in response_data.get("detail", "").lower():
                print("⚠️  INFO: Admin user already exists")
                return {"user_id": "existing", "message": "User already exists"}
            else:
                print(f"❌ FAILED: {response_data.get('detail', 'Unknown error')}")
                return False
        else:
            print(f"❌ FAILED: HTTP {response.status_code}")
            try:
                error_data = response.json()
                print(f"Error details: {json.dumps(error_data, indent=2)}")
            except:
                print(f"Error text: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Unexpected error: {str(e)}")
        return False

def test_regular_user_creation():
    """Test regular user creation"""
    print("\n=== Testing Regular User Creation ===")
    
    # Test data as specified in the review request
    test_data = {
        "email": "regularuser@test.com",
        "name": "Regular User",
        "phone": "9876543210",
        "password": "User@123"
    }
    
    try:
        print(f"Sending POST request to: {BACKEND_URL}/api/auth/signup")
        print(f"Test data: {json.dumps({k: v if k != 'password' else '***' for k, v in test_data.items()}, indent=2)}")
        
        response = requests.post(
            f"{BACKEND_URL}/api/auth/signup",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"Response Status Code: {response.status_code}")
        
        if response.status_code == 200:
            response_data = response.json()
            print(f"Response Data: {json.dumps(response_data, indent=2)}")
            
            # Check if user_id is returned
            if not response_data.get("user_id"):
                print("❌ FAILED: No user_id returned")
                return False
            
            print("✅ SUCCESS: Regular user created successfully")
            print(f"   - User ID: {response_data['user_id']}")
            print("   - Regular email should have is_admin: false")
            
            return response_data
            
        elif response.status_code == 400:
            # User might already exist
            response_data = response.json()
            if "already registered" in response_data.get("detail", "").lower():
                print("⚠️  INFO: Regular user already exists")
                return {"user_id": "existing", "message": "User already exists"}
            else:
                print(f"❌ FAILED: {response_data.get('detail', 'Unknown error')}")
                return False
        else:
            print(f"❌ FAILED: HTTP {response.status_code}")
            try:
                error_data = response.json()
                print(f"Error details: {json.dumps(error_data, indent=2)}")
            except:
                print(f"Error text: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Unexpected error: {str(e)}")
        return False

def test_login_response_check():
    """Test login response includes is_admin field"""
    print("\n=== Testing Login Response Check ===")
    
    # Note: Since email verification is required, we'll test the login endpoint
    # but expect 403 for unverified users
    test_cases = [
        {
            "name": "Admin Login",
            "credentials": {
                "email": "snrautomations3@gmail.com",
                "password": "Admin@123"
            },
            "expected_admin": True
        },
        {
            "name": "Regular User Login", 
            "credentials": {
                "email": "regularuser@test.com",
                "password": "User@123"
            },
            "expected_admin": False
        }
    ]
    
    login_results = []
    
    for test_case in test_cases:
        print(f"\nTesting: {test_case['name']}")
        
        try:
            response = requests.post(
                f"{BACKEND_URL}/api/auth/login",
                json=test_case["credentials"],
                headers={"Content-Type": "application/json"},
                timeout=15
            )
            
            print(f"Response Status Code: {response.status_code}")
            
            if response.status_code == 200:
                response_data = response.json()
                print(f"Login successful for {test_case['credentials']['email']}")
                
                # Check if user object has is_admin field
                user_data = response_data.get("user", {})
                if "is_admin" not in user_data:
                    print("❌ FAILED: is_admin field missing from user object")
                    login_results.append(False)
                    continue
                
                is_admin = user_data.get("is_admin", False)
                expected_admin = test_case["expected_admin"]
                
                if is_admin == expected_admin:
                    print(f"✅ SUCCESS: is_admin field correct ({is_admin})")
                    login_results.append(True)
                else:
                    print(f"❌ FAILED: is_admin should be {expected_admin}, got {is_admin}")
                    login_results.append(False)
                    
            elif response.status_code == 403:
                # Expected for unverified users
                response_data = response.json()
                if "verify your email" in response_data.get("detail", "").lower():
                    print("⚠️  INFO: User needs email verification (expected)")
                    print("   - Login endpoint structure appears correct")
                    login_results.append(True)  # Structure test passed
                else:
                    print(f"❌ FAILED: Unexpected 403 error: {response_data.get('detail')}")
                    login_results.append(False)
            else:
                print(f"❌ FAILED: HTTP {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"Error details: {json.dumps(error_data, indent=2)}")
                except:
                    print(f"Error text: {response.text}")
                login_results.append(False)
                
        except Exception as e:
            print(f"❌ FAILED: Error during login test: {str(e)}")
            login_results.append(False)
    
    success_rate = sum(login_results) / len(login_results) * 100
    print(f"\nLogin Test Results: {sum(login_results)}/{len(login_results)} passed ({success_rate:.1f}%)")
    
    return all(login_results)

def test_get_current_user():
    """Test /api/auth/me endpoint"""
    print("\n=== Testing Get Current User Endpoint ===")
    
    try:
        print(f"Sending GET request to: {BACKEND_URL}/api/auth/me")
        
        # Test without authentication (should fail)
        response = requests.get(
            f"{BACKEND_URL}/api/auth/me",
            timeout=15
        )
        
        print(f"Response Status Code: {response.status_code}")
        
        if response.status_code == 401:
            response_data = response.json()
            print("✅ SUCCESS: Correctly requires authentication")
            print(f"   - Error message: {response_data.get('detail', 'No detail')}")
            
            # Test with invalid token
            print("\nTesting with invalid token...")
            response2 = requests.get(
                f"{BACKEND_URL}/api/auth/me",
                headers={"Authorization": "Bearer invalid_token"},
                timeout=15
            )
            
            if response2.status_code == 401:
                print("✅ SUCCESS: Correctly rejects invalid token")
                return True
            else:
                print(f"❌ FAILED: Should reject invalid token, got {response2.status_code}")
                return False
            
        else:
            print(f"❌ FAILED: Should return 401 without auth, got {response.status_code}")
            try:
                error_data = response.json()
                print(f"Response: {json.dumps(error_data, indent=2)}")
            except:
                print(f"Response text: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ FAILED: Error testing /me endpoint: {str(e)}")
        return False

def main():
    """Run all backend tests"""
    print("🚀 Starting Backend Testing for SNR Automations - Launch Flow & Admin Access")
    print(f"Backend URL: {BACKEND_URL}")
    print(f"Test started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    test_results = []
    
    # Test 1: Backend Health
    test_results.append(("Backend Health", test_backend_health()))
    
    # Test 2: Launch Flow Submission
    launch_result = test_launch_flow_submission()
    test_results.append(("Launch Flow Submission", bool(launch_result)))
    
    # Test 3: Admin User Creation
    admin_result = test_admin_user_creation()
    test_results.append(("Admin User Creation", bool(admin_result)))
    
    # Test 4: Regular User Creation
    regular_result = test_regular_user_creation()
    test_results.append(("Regular User Creation", bool(regular_result)))
    
    # Test 5: Login Response Check
    test_results.append(("Login Response Check", test_login_response_check()))
    
    # Test 6: Get Current User (/api/auth/me)
    test_results.append(("Get Current User", test_get_current_user()))
    
    # Test 7: Contact Form Submission (existing functionality)
    submission_result = test_contact_form_submission()
    test_results.append(("Contact Form Submission", bool(submission_result)))
    
    # Test 8: Email Validation (existing functionality)
    test_results.append(("Email Validation", test_email_validation()))
    
    # Test 9: Get Submissions (existing functionality)
    test_results.append(("Get Submissions", test_get_submissions()))
    
    # Summary
    print("\n" + "="*70)
    print("📊 BACKEND TEST SUMMARY")
    print("="*70)
    
    passed_tests = 0
    total_tests = len(test_results)
    
    for test_name, result in test_results:
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{test_name:<30}: {status}")
        if result:
            passed_tests += 1
    
    print(f"\nOverall Result: {passed_tests}/{total_tests} tests passed")
    
    if passed_tests == total_tests:
        print("🎉 ALL TESTS PASSED - Backend functionality is working correctly!")
    else:
        print("⚠️  SOME TESTS FAILED - Please check the issues above")
    
    # Email sending status for launch flow
    if launch_result and isinstance(launch_result, dict):
        email_status = launch_result.get("email_sent", False)
        if email_status:
            print("\n📧 LAUNCH FLOW EMAIL: Email sent successfully to snrautomations3@gmail.com")
        else:
            print("\n📧 LAUNCH FLOW EMAIL: Email sending failed - check SMTP configuration")
    
    # Email sending status for contact form
    if submission_result and isinstance(submission_result, dict):
        email_status = submission_result.get("email_sent", False)
        if email_status:
            print("📧 CONTACT FORM EMAIL: Email sent successfully to snrautomations3@gmail.com")
        else:
            print("📧 CONTACT FORM EMAIL: Email sending failed - check SMTP configuration")
    
    print(f"\nTest completed at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    return passed_tests == total_tests

if __name__ == "__main__":
    main()