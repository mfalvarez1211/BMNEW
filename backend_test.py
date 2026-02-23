#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime

# Use the public endpoint from frontend/.env
BASE_URL = "https://screenplay-exchange.preview.emergentagent.com/api"

class BlockMoonAPITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.session = requests.Session()
        self.token = None
        self.user_id = None
        self.test_results = []
        self.failed_tests = []
        
        # Test user data
        self.test_user = {
            "email": f"testuser_{datetime.now().strftime('%H%M%S')}@example.com",
            "password": "TestPass123!",
            "name": "Test User",
            "role": "viewer"
        }
        
        self.test_producer = {
            "email": f"producer_{datetime.now().strftime('%H%M%S')}@example.com", 
            "password": "TestPass123!",
            "name": "Test Producer",
            "role": "producer"
        }

    def log_test(self, test_name, success, response_code=None, error_msg=""):
        result = {
            "test": test_name,
            "success": success,
            "response_code": response_code,
            "error": error_msg,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status_icon = "✅" if success else "❌"
        print(f"{status_icon} {test_name}: {response_code if response_code else ''} {error_msg}")
        
        if not success:
            self.failed_tests.append(test_name)

    def make_request(self, method, endpoint, data=None, headers=None, auth_required=False):
        """Make HTTP request with proper headers"""
        url = f"{self.base_url}/{endpoint.lstrip('/')}"
        req_headers = {"Content-Type": "application/json"}
        
        if headers:
            req_headers.update(headers)
            
        if auth_required and self.token:
            req_headers["Authorization"] = f"Bearer {self.token}"
        
        try:
            if method.upper() == "GET":
                response = self.session.get(url, headers=req_headers)
            elif method.upper() == "POST":
                response = self.session.post(url, json=data, headers=req_headers)
            elif method.upper() == "DELETE":
                response = self.session.delete(url, headers=req_headers)
            else:
                raise ValueError(f"Unsupported method: {method}")
                
            return response
        except Exception as e:
            print(f"Request failed: {str(e)}")
            return None

    def test_health_check(self):
        """Test basic API connectivity"""
        print("\n🔍 Testing API Health Check...")
        response = self.make_request("GET", "/")
        
        if response and response.status_code == 200:
            self.log_test("API Health Check", True, response.status_code)
            return True
        else:
            self.log_test("API Health Check", False, response.status_code if response else "No Response", "API not accessible")
            return False

    def test_database_seeding(self):
        """Test database seeding"""
        print("\n🔍 Testing Database Seeding...")
        response = self.make_request("POST", "/seed")
        
        if response and response.status_code in [200, 400]:  # 400 if already seeded
            self.log_test("Database Seeding", True, response.status_code)
            return True
        else:
            self.log_test("Database Seeding", False, response.status_code if response else "No Response")
            return False

    def test_user_registration(self):
        """Test user registration"""
        print("\n🔍 Testing User Registration...")
        response = self.make_request("POST", "/auth/register", self.test_user)
        
        if response and response.status_code == 200:
            data = response.json()
            self.token = data.get("access_token")
            self.user_id = data.get("user", {}).get("id")
            self.log_test("User Registration", True, response.status_code)
            return True
        else:
            error_msg = response.json().get("detail", "Registration failed") if response else "No response"
            self.log_test("User Registration", False, response.status_code if response else "No Response", error_msg)
            return False

    def test_user_login(self):
        """Test user login"""
        print("\n🔍 Testing User Login...")
        login_data = {"email": self.test_user["email"], "password": self.test_user["password"]}
        response = self.make_request("POST", "/auth/login", login_data)
        
        if response and response.status_code == 200:
            data = response.json()
            self.token = data.get("access_token")
            self.log_test("User Login", True, response.status_code)
            return True
        else:
            error_msg = response.json().get("detail", "Login failed") if response else "No response"
            self.log_test("User Login", False, response.status_code if response else "No Response", error_msg)
            return False

    def test_get_user_profile(self):
        """Test getting user profile"""
        print("\n🔍 Testing Get User Profile...")
        response = self.make_request("GET", "/auth/me", auth_required=True)
        
        if response and response.status_code == 200:
            self.log_test("Get User Profile", True, response.status_code)
            return True
        else:
            error_msg = response.json().get("detail", "Profile fetch failed") if response else "No response"
            self.log_test("Get User Profile", False, response.status_code if response else "No Response", error_msg)
            return False

    def test_films_endpoints(self):
        """Test film-related endpoints"""
        print("\n🔍 Testing Films Endpoints...")
        
        # Test get all films
        response = self.make_request("GET", "/films")
        if response and response.status_code == 200:
            films = response.json()
            self.log_test("Get All Films", True, response.status_code)
            
            if films:
                # Test get featured film
                response = self.make_request("GET", "/films/featured")
                if response and response.status_code == 200:
                    self.log_test("Get Featured Film", True, response.status_code)
                    
                    # Test get specific film
                    film_id = films[0]["id"]
                    response = self.make_request("GET", f"/films/{film_id}")
                    if response and response.status_code == 200:
                        self.log_test("Get Specific Film", True, response.status_code)
                        
                        # Test get similar films
                        response = self.make_request("GET", f"/films/{film_id}/similar")
                        if response and response.status_code == 200:
                            self.log_test("Get Similar Films", True, response.status_code)
                        else:
                            self.log_test("Get Similar Films", False, response.status_code if response else "No Response")
                    else:
                        self.log_test("Get Specific Film", False, response.status_code if response else "No Response")
                else:
                    self.log_test("Get Featured Film", False, response.status_code if response else "No Response")
            else:
                self.log_test("Films Data Available", False, 200, "No films returned")
        else:
            self.log_test("Get All Films", False, response.status_code if response else "No Response")
        
        # Test film categories
        response = self.make_request("GET", "/films/categories")
        if response and response.status_code == 200:
            self.log_test("Get Film Categories", True, response.status_code)
        else:
            self.log_test("Get Film Categories", False, response.status_code if response else "No Response")

    def test_trailers_endpoints(self):
        """Test trailer-related endpoints"""
        print("\n🔍 Testing Trailers Endpoints...")
        
        # Test get all trailers
        response = self.make_request("GET", "/trailers")
        if response and response.status_code == 200:
            trailers = response.json()
            self.log_test("Get All Trailers", True, response.status_code)
            
            if trailers:
                # Test get featured trailer
                response = self.make_request("GET", "/trailers/featured")
                if response and response.status_code == 200:
                    self.log_test("Get Featured Trailer", True, response.status_code)
                    
                    # Test get specific trailer
                    trailer_id = trailers[0]["id"]
                    response = self.make_request("GET", f"/trailers/{trailer_id}")
                    if response and response.status_code == 200:
                        self.log_test("Get Specific Trailer", True, response.status_code)
                    else:
                        self.log_test("Get Specific Trailer", False, response.status_code if response else "No Response")
                else:
                    self.log_test("Get Featured Trailer", False, response.status_code if response else "No Response")
        else:
            self.log_test("Get All Trailers", False, response.status_code if response else "No Response")
        
        # Test trailer categories
        response = self.make_request("GET", "/trailers/categories")
        if response and response.status_code == 200:
            self.log_test("Get Trailer Categories", True, response.status_code)
        else:
            self.log_test("Get Trailer Categories", False, response.status_code if response else "No Response")

    def test_screenplays_endpoints(self):
        """Test screenplay-related endpoints"""
        print("\n🔍 Testing Screenplays Endpoints...")
        
        # Test get all screenplays (without auth)
        response = self.make_request("GET", "/screenplays")
        if response and response.status_code == 200:
            screenplays = response.json()
            self.log_test("Get All Screenplays (Public)", True, response.status_code)
            
            if screenplays:
                # Test get specific screenplay
                screenplay_id = screenplays[0]["id"]
                response = self.make_request("GET", f"/screenplays/{screenplay_id}")
                if response and response.status_code == 200:
                    self.log_test("Get Specific Screenplay", True, response.status_code)
                else:
                    self.log_test("Get Specific Screenplay", False, response.status_code if response else "No Response")
        else:
            self.log_test("Get All Screenplays (Public)", False, response.status_code if response else "No Response")

    def test_screenplay_submission(self):
        """Test screenplay submission (requires auth)"""
        print("\n🔍 Testing Screenplay Submission...")
        
        screenplay_data = {
            "title": "Test Screenplay",
            "logline": "A test screenplay for API testing.",
            "synopsis": "This is a detailed synopsis of our test screenplay for the Block Moon Studio platform.",
            "genre": "Sci-Fi",
            "format": "Feature",
            "page_count": 110,
            "budget_range": "Mid",
            "tone_comparison": "In the vein of Inception meets Blade Runner"
        }
        
        response = self.make_request("POST", "/screenplays/submit", screenplay_data, auth_required=True)
        if response and response.status_code == 200:
            self.log_test("Screenplay Submission", True, response.status_code)
            return response.json().get("id")
        else:
            error_msg = response.json().get("detail", "Submission failed") if response else "No response"
            self.log_test("Screenplay Submission", False, response.status_code if response else "No Response", error_msg)
            return None

    def test_watchlist_functionality(self):
        """Test watchlist add/remove functionality"""
        print("\n🔍 Testing Watchlist Functionality...")
        
        # First get a film to add to watchlist
        response = self.make_request("GET", "/films")
        if response and response.status_code == 200:
            films = response.json()
            if films:
                film_id = films[0]["id"]
                
                # Add to watchlist
                response = self.make_request("POST", f"/watchlist/{film_id}", auth_required=True)
                if response and response.status_code == 200:
                    self.log_test("Add to Watchlist", True, response.status_code)
                    
                    # Get watchlist
                    response = self.make_request("GET", "/watchlist", auth_required=True)
                    if response and response.status_code == 200:
                        self.log_test("Get Watchlist", True, response.status_code)
                        
                        # Remove from watchlist
                        response = self.make_request("DELETE", f"/watchlist/{film_id}", auth_required=True)
                        if response and response.status_code == 200:
                            self.log_test("Remove from Watchlist", True, response.status_code)
                        else:
                            self.log_test("Remove from Watchlist", False, response.status_code if response else "No Response")
                    else:
                        self.log_test("Get Watchlist", False, response.status_code if response else "No Response")
                else:
                    self.log_test("Add to Watchlist", False, response.status_code if response else "No Response")
            else:
                self.log_test("Watchlist Test Setup", False, 200, "No films available for watchlist test")
        else:
            self.log_test("Watchlist Test Setup", False, response.status_code if response else "No Response")

    def test_producer_access_request(self):
        """Test producer access request"""
        print("\n🔍 Testing Producer Access Request...")
        
        producer_data = {
            "company": "Test Production Company",
            "message": "Testing producer access request functionality"
        }
        
        response = self.make_request("POST", "/producer-access/request", producer_data, auth_required=True)
        if response and response.status_code == 200:
            self.log_test("Producer Access Request", True, response.status_code)
        else:
            error_msg = response.json().get("detail", "Request failed") if response else "No response"
            self.log_test("Producer Access Request", False, response.status_code if response else "No Response", error_msg)

    def test_search_functionality(self):
        """Test search functionality"""
        print("\n🔍 Testing Search Functionality...")
        
        # Test general search
        response = self.make_request("GET", "/search?q=test")
        if response and response.status_code == 200:
            self.log_test("General Search", True, response.status_code)
        else:
            self.log_test("General Search", False, response.status_code if response else "No Response")
        
        # Test type-specific search
        for search_type in ["films", "trailers", "screenplays"]:
            response = self.make_request("GET", f"/search?q=test&type={search_type}")
            if response and response.status_code == 200:
                self.log_test(f"Search {search_type.title()}", True, response.status_code)
            else:
                self.log_test(f"Search {search_type.title()}", False, response.status_code if response else "No Response")

    def test_inquiry_functionality(self):
        """Test screenplay inquiry functionality"""
        print("\n🔍 Testing Inquiry Functionality...")
        
        # First get a screenplay to inquire about
        response = self.make_request("GET", "/screenplays")
        if response and response.status_code == 200:
            screenplays = response.json()
            if screenplays:
                screenplay_id = screenplays[0]["id"]
                
                inquiry_data = {
                    "screenplay_id": screenplay_id,
                    "message": "Test inquiry about this screenplay"
                }
                
                response = self.make_request("POST", f"/screenplays/{screenplay_id}/inquiry", inquiry_data, auth_required=True)
                if response and response.status_code == 200:
                    self.log_test("Screenplay Inquiry", True, response.status_code)
                else:
                    error_msg = response.json().get("detail", "Inquiry failed") if response else "No response"
                    self.log_test("Screenplay Inquiry", False, response.status_code if response else "No Response", error_msg)
            else:
                self.log_test("Inquiry Test Setup", False, 200, "No screenplays available for inquiry test")
        else:
            self.log_test("Inquiry Test Setup", False, response.status_code if response else "No Response")

    def run_all_tests(self):
        """Run all test suites"""
        print("🚀 Starting Block Moon Studio API Tests...")
        print(f"Testing against: {self.base_url}")
        
        # Basic connectivity and setup
        if not self.test_health_check():
            print("❌ API not accessible. Stopping tests.")
            return self.generate_report()
        
        self.test_database_seeding()
        
        # Authentication tests
        auth_success = self.test_user_registration()
        if not auth_success:
            print("⚠️ Registration failed, trying login...")
            auth_success = self.test_user_login()
        
        if auth_success:
            self.test_get_user_profile()
        
        # Content tests (work without auth)
        self.test_films_endpoints()
        self.test_trailers_endpoints()
        self.test_screenplays_endpoints()
        
        # Search functionality
        self.test_search_functionality()
        
        # Authenticated features (if user is logged in)
        if self.token:
            self.test_screenplay_submission()
            self.test_watchlist_functionality()
            self.test_producer_access_request()
            self.test_inquiry_functionality()
        else:
            print("⚠️ Skipping authenticated tests - no valid token")
        
        return self.generate_report()

    def generate_report(self):
        """Generate test report"""
        total_tests = len(self.test_results)
        passed_tests = len([t for t in self.test_results if t["success"]])
        failed_tests = total_tests - passed_tests
        
        print(f"\n📊 Test Results Summary:")
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests} ✅")
        print(f"Failed: {failed_tests} ❌")
        print(f"Success Rate: {(passed_tests/total_tests*100):.1f}%")
        
        if self.failed_tests:
            print(f"\n❌ Failed Tests:")
            for test in self.failed_tests:
                print(f"  - {test}")
        
        # Return summary for main script
        return {
            "total": total_tests,
            "passed": passed_tests,
            "failed": failed_tests,
            "success_rate": passed_tests/total_tests*100 if total_tests > 0 else 0,
            "failed_test_names": self.failed_tests,
            "detailed_results": self.test_results
        }

def main():
    """Main test execution"""
    tester = BlockMoonAPITester()
    results = tester.run_all_tests()
    
    # Save detailed results
    with open('/app/test_reports/backend_test_results.json', 'w') as f:
        json.dump(results, f, indent=2)
    
    # Exit with proper code
    return 0 if results["failed"] == 0 else 1

if __name__ == "__main__":
    sys.exit(main())