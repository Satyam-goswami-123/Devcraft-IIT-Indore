from flask import Flask, jsonify, request
from flask_cors import CORS
from api.location_routes import location_bp
from models.location import Location
import json

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Register blueprints
app.register_blueprint(location_bp, url_prefix='/api')

@app.route('/')
def home():
    return jsonify({
        "message": "Backend API is running",
        "status": "success",
        "endpoints": {
            "locations": "/api/locations",
            "volunteers": "/api/volunteers",
            "events": "/api/events"
        }
    })

@app.route('/api/volunteers', methods=['GET'])
def get_volunteers():
    # Mock volunteer data
    volunteers = [
        {
            "id": 1,
            "name": "Rahul Kumar",
            "zone": "Entry Gate",
            "status": "active",
            "lat": 28.6139,
            "lng": 77.2090,
            "skills": ["Crowd Control", "First Aid"]
        },
        {
            "id": 2,
            "name": "Priya Sharma",
            "zone": "Crowd Zone A",
            "status": "idle",
            "lat": 28.6129,
            "lng": 77.2080,
            "skills": ["Registration", "Multilingual"]
        },
        {
            "id": 3,
            "name": "Arjun Singh",
            "zone": "Medical Tent",
            "status": "sos",
            "lat": 28.6119,
            "lng": 77.2070,
            "skills": ["Medical Support", "Emergency"]
        }
    ]
    return jsonify(volunteers)

@app.route('/api/events', methods=['GET'])
def get_events():
    # Mock event data
    events = [
        {
            "id": 1,
            "name": "Tech Conference 2024",
            "location": "Delhi Convention Center",
            "date": "2024-12-15",
            "volunteers_needed": 50,
            "volunteers_registered": 45,
            "status": "active"
        },
        {
            "id": 2,
            "name": "Community Health Camp",
            "location": "City Hospital",
            "date": "2024-12-20",
            "volunteers_needed": 25,
            "volunteers_registered": 22,
            "status": "upcoming"
        }
    ]
    return jsonify(events)

@app.errorhandler(404)
def not_found(error):
    return jsonify({
        "error": "Endpoint not found",
        "message": "The requested resource was not found on this server"
    }), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        "error": "Internal server error",
        "message": "An unexpected error occurred"
    }), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
