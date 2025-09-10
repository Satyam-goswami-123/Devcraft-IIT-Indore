import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  MapPin,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  ZoomIn,
  ZoomOut,
  Layers,
  RotateCcw
} from "lucide-react";

export function LiveMapPanel() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [mapView, setMapView] = useState<"satellite" | "street">("street");

  const zones = [
    { id: "entry", name: "Entry Gate", volunteers: 12, color: "bg-blue-500", status: "active" },
    { id: "crowda", name: "Crowd Zone A", volunteers: 8, color: "bg-green-500", status: "active" },
    { id: "medical", name: "Medical Tent", volunteers: 4, color: "bg-purple-500", status: "active" },
    { id: "water", name: "Water Station", volunteers: 6, color: "bg-orange-500", status: "warning" },
    { id: "finish", name: "Finish Line", volunteers: 10, color: "bg-red-500", status: "alert" }
  ];

  const volunteers = [
    { id: 1, name: "Rahul Kumar", zone: "Entry Gate", status: "active", lat: 28.6139, lng: 77.2090 },
    { id: 2, name: "Priya Sharma", zone: "Crowd Zone A", status: "idle", lat: 28.6129, lng: 77.2080 },
    { id: 3, name: "Arjun Singh", zone: "Medical Tent", status: "sos", lat: 28.6119, lng: 77.2070 },
    { id: 4, name: "Meera Patel", zone: "Water Station", status: "active", lat: 28.6149, lng: 77.2100 }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case "active": return "bg-green-500";
      case "idle": return "bg-yellow-500";
      case "sos": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case "active": return CheckCircle;
      case "idle": return Clock;
      case "sos": return AlertTriangle;
      default: return Users;
    }
  };

  return (
    <Card className="h-[500px] border-0 shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-blue-600" />
            Live Map View
          </CardTitle>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Layers className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Zone Legend */}
        <div className="flex flex-wrap gap-2 mt-4">
          {zones.map((zone) => (
            <button
              key={zone.id}
              onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
              className={`flex items-center space-x-2 px-3 py-1 rounded-lg border transition-all duration-200 ${
                selectedZone === zone.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              }`}
            >
              <div className={`w-3 h-3 rounded-full ${zone.color}`}></div>
              <span className="text-sm font-medium">{zone.name}</span>
              <Badge variant="secondary" className="text-xs">
                {zone.volunteers}
              </Badge>
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="p-0 relative">
        {/* Mock Map Interface */}
        <div className="h-80 bg-gradient-to-br from-blue-100 to-green-50 relative overflow-hidden rounded-b-lg">
          {/* Map Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-12 grid-rows-8 h-full">
              {Array.from({ length: 96 }).map((_, i) => (
                <div key={i} className="border border-gray-300"></div>
              ))}
            </div>
          </div>

          {/* Zone Overlays */}
          {zones.map((zone, index) => (
            <div
              key={zone.id}
              className={`absolute rounded-full border-4 border-white shadow-lg transition-all duration-300 ${
                zone.color.replace('bg-', 'bg-opacity-30 bg-')
              } ${selectedZone === zone.id ? 'scale-110 ring-2 ring-blue-500' : ''}`}
              style={{
                width: `${80 + index * 10}px`,
                height: `${80 + index * 10}px`,
                top: `${20 + index * 15}%`,
                left: `${10 + index * 18}%`
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`text-white font-bold text-xs px-2 py-1 rounded ${zone.color}`}>
                  {zone.volunteers}
                </div>
              </div>
            </div>
          ))}

          {/* Volunteer Pins */}
          {volunteers.map((volunteer, index) => {
            const StatusIcon = getStatusIcon(volunteer.status);
            return (
              <div
                key={volunteer.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{
                  top: `${30 + index * 20}%`,
                  left: `${25 + index * 15}%`
                }}
              >
                <div className={`w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${getStatusColor(volunteer.status)}`}>
                  <StatusIcon className="h-3 w-3 text-white" />
                </div>

                {/* Tooltip */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  <div className="font-medium">{volunteer.name}</div>
                  <div className="text-gray-300">{volunteer.zone}</div>
                </div>
              </div>
            );
          })}

          {/* Live Status Indicator */}
          <div className="absolute top-4 right-4 bg-white rounded-lg px-3 py-2 shadow-lg">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">Live Tracking</span>
            </div>
          </div>
        </div>

        {/* Map Controls Footer */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg p-2 shadow-lg">
          <div className="text-xs text-gray-600 mb-1">Total Active</div>
          <div className="font-bold text-blue-900">{volunteers.filter(v => v.status === 'active').length} / {volunteers.length}</div>
        </div>

        <div className="absolute bottom-4 right-4 bg-white rounded-lg p-2 shadow-lg">
          <div className="text-xs text-gray-600 mb-1">Alerts</div>
          <div className="font-bold text-red-600">{volunteers.filter(v => v.status === 'sos').length}</div>
        </div>
      </CardContent>
    </Card>
  );
}

const EventVolunteers: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Event Volunteers</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Coordinate large-scale events with intelligent volunteer assignment, location tracking, and seamless communication.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <LiveMapPanel />

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-blue-600" />
                  Volunteer Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <div className="font-medium text-green-900">Active Volunteers</div>
                      <div className="text-sm text-green-700">Currently on duty</div>
                    </div>
                    <Badge className="bg-green-500">24</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div>
                      <div className="font-medium text-yellow-900">Standby</div>
                      <div className="text-sm text-yellow-700">Available for assignment</div>
                    </div>
                    <Badge className="bg-yellow-500">8</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div>
                      <div className="font-medium text-red-900">Emergency</div>
                      <div className="text-sm text-red-700">Requires immediate attention</div>
                    </div>
                    <Badge className="bg-red-500">2</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-orange-600" />
                  Recent Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-orange-900">Medical emergency in Zone B</div>
                      <div className="text-sm text-orange-700">2 minutes ago</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-blue-900">Volunteer assigned to Water Station</div>
                      <div className="text-sm text-blue-700">5 minutes ago</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventVolunteers;
