from flask import Blueprint, jsonify, request
from models.location import get_all_locations, get_location_by_id, get_locations_by_zone, get_driver_location, simulate_driver_movement

location_bp = Blueprint('location', __name__)

@location_bp.route('/locations', methods=['GET'])
def get_locations():
    """
    Get all locations or filter by zone
    Query parameters:
    - zone: Filter locations by zone (optional)
    """
    zone = request.args.get('zone')

    if zone:
        locations = get_locations_by_zone(zone)
    else:
        locations = get_all_locations()

    return jsonify({
        "success": True,
        "data": locations,
        "count": len(locations)
    })

@location_bp.route('/locations/<int:location_id>', methods=['GET'])
def get_location(location_id):
    """
    Get a specific location by ID
    """
    location = get_location_by_id(location_id)

    if location:
        return jsonify({
            "success": True,
            "data": location
        })
    else:
        return jsonify({
            "success": False,
            "error": "Location not found"
        }), 404

@location_bp.route('/locations/zones', methods=['GET'])
def get_zones():
    """
    Get all available zones
    """
    zones = [
        {"id": "entry", "name": "Entry Gate", "color": "#3B82F6"},
        {"id": "crowd_a", "name": "Crowd Zone A", "color": "#10B981"},
        {"id": "medical", "name": "Medical Tent", "color": "#8B5CF6"},
        {"id": "water", "name": "Water Station", "color": "#F59E0B"},
        {"id": "finish", "name": "Finish Line", "color": "#EF4444"}
    ]

    return jsonify({
        "success": True,
        "data": zones
    })

@location_bp.route('/locations/stats', methods=['GET'])
def get_location_stats():
    """
    Get location statistics
    """
    all_locations = get_all_locations()

    stats = {
        "total_locations": len(all_locations),
        "active_locations": len([l for l in all_locations if l["status"] == "active"]),
        "warning_locations": len([l for l in all_locations if l["status"] == "warning"]),
        "zones_count": len(set([l["zone"] for l in all_locations if l["zone"]]))
    }

    return jsonify({
        "success": True,
        "data": stats
    })

@location_bp.route('/driver-location', methods=['GET'])
def get_driver_location_endpoint():
    """
    Get driver location
    Query parameters:
    - driver_id: Driver ID (optional, defaults to D001)
    """
    driver_id = request.args.get('driver_id', 'D001')
    driver_location = get_driver_location(driver_id)

    if driver_location:
        return jsonify({
            "success": True,
            "data": driver_location
        })
    else:
        return jsonify({
            "success": False,
            "error": "Driver not found"
        }), 404

@location_bp.route('/driver-location/simulate', methods=['POST'])
def simulate_driver_movement_endpoint():
    """
    Simulate driver movement (for testing purposes)
    Query parameters:
    - driver_id: Driver ID (optional, defaults to D001)
    """
    driver_id = request.args.get('driver_id', 'D001')
    updated_location = simulate_driver_movement(driver_id)

    if updated_location:
        return jsonify({
            "success": True,
            "data": updated_location,
            "message": "Driver location simulated"
        })
    else:
        return jsonify({
            "success": False,
            "error": "Driver not found"
        }), 404
