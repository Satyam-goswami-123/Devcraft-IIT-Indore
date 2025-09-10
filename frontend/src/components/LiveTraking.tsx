import React, { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    google: any;
  }
}

const LiveTraking: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markerInstance = useRef<any>(null);

  const [location, setLocation] = useState({ lat: 22.7196, lng: 75.8577 }); // Indore initial

  // Function to fetch driver location from backend API
  const fetchDriverLocation = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/locations/1");
      if (!response.ok) {
        throw new Error("Failed to fetch location");
      }
      const data = await response.json();
      return { lat: data.data.latitude, lng: data.data.longitude };
    } catch (error) {
      console.error("Error fetching driver location:", error);
      return location; // fallback to current location
    }
  };

  // Init Google Map and marker once
  useEffect(() => {
    if (mapRef.current && !mapInstance.current && window.google) {
      const startLocation = { lat: location.lat, lng: location.lng };

      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        zoom: 16,
        center: startLocation,
        mapTypeId: "roadmap",
      });

      markerInstance.current = new window.google.maps.Marker({
        position: startLocation,
        map: mapInstance.current,
        title: "Delivery Person",
      });
    }
  }, []);

  // Update driver location on map and state
  const updateDriverLocation = async () => {
    const newLoc = await fetchDriverLocation();
    setLocation(newLoc);
    if (markerInstance.current && mapInstance.current) {
      markerInstance.current.setPosition(newLoc);
      mapInstance.current.setCenter(newLoc);
    }
  };

  // Auto update location every 12 seconds
  useEffect(() => {
    updateDriverLocation();
    const intervalId = setInterval(updateDriverLocation, 12000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <header
        style={{
          backgroundColor: "#247cff",
          color: "white",
          padding: "1.5rem",
          textAlign: "center",
          fontSize: "2rem",
          fontWeight: "bold",
          boxShadow: "0 2px 10px rgba(36,124,255,0.3)",
          borderRadius: "0 0 40px 40px",
        }}
      >
         Live Tracking
      </header>
      <div
        ref={mapRef}
        id="map"
        style={{
          flexGrow: 1,
          width: "95vw",
          maxWidth: 1000,
          margin: "2rem auto",
          borderRadius: 20,
          boxShadow: "0 4px 22px rgba(36,124,255,0.2)",
          minHeight: "60vh",
        }}
      ></div>
      <div
        className="info-box"
        style={{
          maxWidth: 1000,
          margin: "0 auto 24px auto",
          background: "white",
          borderRadius: 15,
          boxShadow: "0 2px 15px rgba(36,124,255,0.12)",
          padding: "20px 24px",
          fontSize: "1.2rem",
          color: "#26337a",
          textAlign: "center",
        }}
      >
        Driver Location:{" "}
        <span id="locationTxt">
          {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
        </span>
        <br />
        <button
          id="refreshBtn"
          onClick={updateDriverLocation}
          style={{
            marginTop: 12,
            padding: "10px 28px",
            fontSize: "1.1rem",
            fontWeight: 600,
            border: "none",
            borderRadius: 8,
            backgroundColor: "#247cff",
            color: "white",
            cursor: "pointer",
            boxShadow: "0 3px 10px rgba(36,124,255,0.25)",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget.style.backgroundColor = "#115abb");
          }}
          onMouseLeave={(e) => {
            (e.currentTarget.style.backgroundColor = "#247cff");
          }}
        >
          Refresh Location
        </button>
      </div>
    </>
  );
};

export default LiveTraking;
