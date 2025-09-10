class Location:
    def __init__(self, id, name, latitude, longitude, zone=None, status="active"):
        self.id = id
        self.name = name
        self.latitude = latitude
        self.longitude = longitude
        self.zone = zone
        self.status = status

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "latitude": self.latitude,
            "longitude": self.longitude,
            "zone": self.zone,
            "status": self.status
        }

# Mock data for locations
locations_data = [
    Location(1, "Entry Gate", 28.6139, 77.2090, "entry", "active"),
    Location(2, "Crowd Zone A", 28.6129, 77.2080, "crowd_a", "active"),
    Location(3, "Medical Tent", 28.6119, 77.2070, "medical", "active"),
    Location(4, "Water Station", 28.6149, 77.2100, "water", "warning"),
    Location(5, "Finish Line", 28.6109, 77.2060, "finish", "active")
]

def get_all_locations():
    return [location.to_dict() for location in locations_data]

def get_location_by_id(location_id):
    for location in locations_data:
        if location.id == location_id:
            return location.to_dict()
    return None

def get_locations_by_zone(zone):
    return [location.to_dict() for location in locations_data if location.zone == zone]

# Driver Location Model
class DriverLocation:
    def __init__(self, driver_id, name, latitude, longitude, status="active"):
        self.driver_id = driver_id
        self.name = name
        self.latitude = latitude
        self.longitude = longitude
        self.status = status

    def to_dict(self):
        return {
            "driver_id": self.driver_id,
            "name": self.name,
            "latitude": self.latitude,
            "longitude": self.longitude,
            "status": self.status
        }

# Mock driver location data (simulating real-time updates)
driver_locations_data = [
    DriverLocation("D001", "Rohan Sharma", 22.7196, 75.8577, "active"),  # Indore coordinates
]

def get_driver_location(driver_id="D001"):
    """
    Get driver location by ID (default to first driver for demo)
    """
    for driver in driver_locations_data:
        if driver.driver_id == driver_id:
            return driver.to_dict()
    return None

def update_driver_location(driver_id, latitude, longitude):
    """
    Update driver location (for simulation purposes)
    """
    for driver in driver_locations_data:
        if driver.driver_id == driver_id:
            driver.latitude = latitude
            driver.longitude = longitude
            return driver.to_dict()
    return None

def simulate_driver_movement(driver_id="D001"):
    """
    Simulate driver movement by slightly changing coordinates
    """
    import random
    driver = next((d for d in driver_locations_data if d.driver_id == driver_id), None)
    if driver:
        # Small random movement
        lat_change = random.uniform(-0.001, 0.001)
        lng_change = random.uniform(-0.001, 0.001)
        driver.latitude += lat_change
        driver.longitude += lng_change
        return driver.to_dict()
    return None
