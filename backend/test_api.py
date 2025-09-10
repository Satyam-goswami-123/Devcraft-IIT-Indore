import requests
import json

BASE_URL = "http://localhost:5000"

def test_endpoint(endpoint, description):
    try:
        response = requests.get(f"{BASE_URL}{endpoint}")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ {description}: SUCCESS")
            print(f"   Status: {response.status_code}")
            if isinstance(data, list):
                print(f"   Items returned: {len(data)}")
            elif isinstance(data, dict) and 'count' in data:
                print(f"   Items returned: {data['count']}")
            print(f"   Sample data: {json.dumps(data, indent=2)[:200]}...")
        else:
            print(f"❌ {description}: FAILED - Status {response.status_code}")
    except Exception as e:
        print(f"❌ {description}: ERROR - {str(e)}")
    print("-" * 50)

def main():
    print("🚀 Testing Backend API Endpoints")
    print("=" * 50)

    # Test home endpoint
    test_endpoint("/", "Home endpoint")

    # Test locations endpoint
    test_endpoint("/api/locations", "Locations endpoint")

    # Test volunteers endpoint
    test_endpoint("/api/volunteers", "Volunteers endpoint")

    # Test events endpoint
    test_endpoint("/api/events", "Events endpoint")

    # Test location zones
    test_endpoint("/api/locations/zones", "Location zones endpoint")

    # Test location stats
    test_endpoint("/api/locations/stats", "Location stats endpoint")

    print("🎉 API Testing Complete!")

if __name__ == "__main__":
    main()
