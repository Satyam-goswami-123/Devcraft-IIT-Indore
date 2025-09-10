import React, { useState } from "react";
import {
  MapPin,
  Truck,
  Clock,
  CheckCircle,
  RefreshCcw,
  Users,
} from "lucide-react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

// --- Mock Types ---
type Delivery = {
  id: string;
  packageId: string;
  destination: string;
  status: "Pending" | "In Transit" | "Delivered";
  estimatedTime: string;
  agentId?: string;
  location: google.maps.LatLngLiteral;
};

type Agent = {
  id: string;
  name: string;
  currentLocation: google.maps.LatLngLiteral;
  status: "Available" | "Delivering" | "Unavailable";
  assignedPackages: number;
};

// --- Mock Data ---
const initialDeliveries: Delivery[] = [
  {
    id: "D01",
    packageId: "P001",
    destination: "Central Park",
    status: "Pending",
    estimatedTime: "12:30 PM",
    location: { lat: 28.6139, lng: 77.209 },
  },
  {
    id: "D02",
    packageId: "P002",
    destination: "5th Avenue",
    status: "In Transit",
    estimatedTime: "1:15 PM",
    agentId: "A01",
    location: { lat: 19.076, lng: 72.8777 },
  },
  {
    id: "D03",
    packageId: "P003",
    destination: "Broadway",
    status: "Delivered",
    estimatedTime: "11:50 AM",
    agentId: "A02",
    location: { lat: 13.0827, lng: 80.2707 },
  },
];

const initialAgents: Agent[] = [
  {
    id: "A01",
    name: "John Doe",
    currentLocation: { lat: 19.076, lng: 72.8777 },
    status: "Delivering",
    assignedPackages: 3,
  },
  {
    id: "A02",
    name: "Jane Smith",
    currentLocation: { lat: 13.0827, lng: 80.2707 },
    status: "Available",
    assignedPackages: 0,
  },
];

// Map container styling
const containerStyle = {
  width: "100%",
  height: "500px",
  borderRadius: "0.5rem",
};

// Center the map on India
const indiaCenter = {
  lat: 20.5937,
  lng: 78.9629,
};

const GOOGLE_MAPS_API_KEY = "YOUR_GOOGLE_MAPS_API_KEY";

function StatusBadge({ status }: { status: string }) {
  const colors = {
    Pending: "bg-yellow-200 text-yellow-800",
    "In Transit": "bg-blue-200 text-blue-800",
    Delivered: "bg-green-200 text-green-800",
    Available: "bg-green-200 text-green-800",
    Delivering: "bg-orange-200 text-orange-800",
    Unavailable: "bg-gray-200 text-gray-800",
  };
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${colors[status as keyof typeof colors]
        }`}
    >
      {status}
    </span>
  );
}

export default function VibrantLogisticsDashboard() {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
  });

  const [deliveries] = useState<Delivery[]>(initialDeliveries);
  const [agents] = useState<Agent[]>(initialAgents);

  if (loadError) return <div>Error loading map</div>;
  if (!isLoaded) return <div>Loading map...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-purple-100 to-pink-50 p-8 font-sans">
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-500">
          AI Logistics Dashboard
        </h1>
        <button className="flex items-center gap-2 bg-pink-500 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-pink-600 transition">
          <RefreshCcw size={24} />
          Refresh Data
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Panel: Agents & Deliveries */}
        <div className="lg:col-span-1 space-y-10">
          {/* Agents */}
          <section className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <h2 className="flex items-center gap-3 text-xl font-semibold text-purple-700 mb-6">
              <Truck size={28} /> Delivery Agents
            </h2>
            <div className="space-y-5 max-h-[360px] overflow-y-auto">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="p-4 border border-purple-200 rounded-lg cursor-pointer hover:shadow-md transition"
                >
                  <h3 className="font-bold text-lg">{agent.name}</h3>
                  <p className="text-sm text-purple-500">
                    Location: {agent.currentLocation.lat.toFixed(3)},{" "}
                    {agent.currentLocation.lng.toFixed(3)}
                  </p>
                  <div className="mt-2">
                    <StatusBadge status={agent.status} />
                    <span className="ml-4 text-sm text-purple-600 font-medium">
                      Packages: {agent.assignedPackages}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Deliveries */}
          <section className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <h2 className="flex items-center gap-3 text-xl font-semibold text-pink-700 mb-6">
              <MapPin size={28} /> Delivery Packages
            </h2>
            <div className="space-y-5 max-h-[360px] overflow-y-auto">
              {deliveries.map((order) => (
                <div
                  key={order.id}
                  className="p-4 border border-pink-200 rounded-lg cursor-pointer hover:shadow-md transition"
                >
                  <h3 className="font-semibold text-lg">
                    Package {order.packageId}
                  </h3>
                  <p>Destination: {order.destination}</p>
                  <p>
                    Status: <StatusBadge status={order.status} />
                  </p>
                  <p>ETA: {order.estimatedTime}</p>
                  {order.agentId && <p>Agent: {order.agentId}</p>}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Panel: Map */}
        <div className="lg:col-span-3 space-y-8">
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-300">
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={indiaCenter}
              zoom={5}
              options={{
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: false,
              }}
            >
              {agents.map((agent) => (
                <Marker
                  key={agent.id}
                  position={agent.currentLocation}
                  label={{
                    text: agent.name,
                    className:
                      "font-semibold text-purple-800 bg-white px-1 rounded pointer-events-none select-none",
                  }}
                  icon={{
                    url:
                      agent.status === "Available"
                        ? "http://maps.google.com/mapfiles/ms/icons/green-dot.png"
                        : agent.status === "Delivering"
                        ? "http://maps.google.com/mapfiles/ms/icons/orange-dot.png"
                        : "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
                  }}
                />
              ))}
              {deliveries.map((dec) => (
                <Marker
                  key={dec.id}
                  position={dec.location}
                  icon={{
                    url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
                  }}
                />
              ))}
            </GoogleMap>
          </div>
        </div>
      </div>
    </div>
  );
}
