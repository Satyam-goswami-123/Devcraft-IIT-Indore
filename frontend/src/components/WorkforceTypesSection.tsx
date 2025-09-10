import React from "react";
import { useNavigate } from "react-router-dom";

interface WorkforceType {
  title: string;
  description: string;
  icon: React.ElementType;
  image: string;
  features: string[];
  onClick: () => void;
}

import { Truck, Recycle, Users, ArrowRight } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function WorkforceTypesSection() {
  const navigate = useNavigate();

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  const workforceTypes: WorkforceType[] = [
    {
      title: "Delivery Agents",
      description: "Optimize delivery routes, track packages in real-time, and ensure timely customer satisfaction with AI-powered logistics.",
      icon: Truck,
      image: "https://images.unsplash.com/photo-1662135426498-72a27149a7dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHRydWNrJTIwcm91dGUlMjBuYXZpZ2F0aW9ufGVufDF8fHx8MTc1NjU4NTcxNHww&ixlib=rb-4.1.0&q=80&w=1080",
      features: ["Route Optimization", "Real-time Tracking", "Delivery Confirmation"],
      onClick: () => handleNavigate("/delivery-agents"),
    },
    {
      title: "Sanitation Workers",
      description: "Streamline waste management operations with geo-fenced zones, automated scheduling, and progress monitoring.",
      icon: Recycle,
      image: "https://images.unsplash.com/photo-1559307183-517680cd78d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5pdGF0aW9uJTIwd29ya2VycyUyMGNsZWFuaW5nJTIwc3RyZWV0fGVufDF8fHx8MTc1NjU4NTcxNXww&ixlib=rb-4.1.0&q=80&w=1080",
      features: ["Zone Management", "Task Scheduling", "Compliance Tracking"],
      onClick: () => handleNavigate("/sanitation-workers")
    },
    {
      title: "Event Volunteers",
      description: "Coordinate large-scale events with intelligent volunteer assignment, location tracking, and seamless communication.",
      icon: Users,
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMHZvbHVudGVlcnMlMjBjb29yZGluYXRpb258ZW58MXx8fHwxNzU2NTg1NzE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      features: ["Volunteer Assignment", "Location Coordination", "Emergency Alerts"],
      onClick: () => handleNavigate("/event-volunteers") // updated
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 mb-4">Supported Workforce Types</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Empowering diverse teams with intelligent automation and real-time coordination across multiple industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {workforceTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <Card
                key={index}
                onClick={type.onClick}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white overflow-hidden transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={type.image}
                    alt={type.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-orange-500 p-3 rounded-lg">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-blue-900 mb-3">{type.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{type.description}</p>

                  <div className="space-y-2 mb-6">
                    {type.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-500">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Button variant="ghost" className="text-blue-600 hover:text-blue-800 p-0 h-auto font-semibold">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button
            onClick={() => handleNavigate("more-use-cases")}
            className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3"
          >
            Explore More Use Cases
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
