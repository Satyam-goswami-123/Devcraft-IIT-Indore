import { Card, CardContent } from "./ui/card";
import {
  MapPin,
  Brain,
  Shield,
  Volume2,
  AlertTriangle,
  BarChart3
} from "lucide-react";
import { useNavigate } from 'react-router-dom';

export function CoreFeaturesSection() {
  const navigate = useNavigate();
  const handleNavigate = (path) => navigate(path);

  const features = [
    {
      icon: MapPin,
      title: "Live Tracking",
      description: "Real-time GPS monitoring with precise location updates and route visualization for complete workforce visibility.",
      color: "from-blue-500 to-blue-600",
      onClick: () => handleNavigate("/live-tracking")
    },
    {
      icon: Brain,
      title: "AI Task Assignment",
      description: "Intelligent algorithms automatically assign optimal tasks based on skills, location, and workload distribution.",
      color: "from-orange-500 to-orange-600",
      onClick: () => handleNavigate("/aitaskAssistant")
    },
    {
      icon: Shield,
      title: "Geo-fenced Confirmation",
      description: "Automatic task verification when workers enter designated zones, ensuring accurate completion tracking.",
      color: "from-green-500 to-green-600",
      onClick: () => handleNavigate("/geofencing")
    },
    {
      icon: Volume2,
      title: "Multilingual Voice Guidance",
      description: "Voice-enabled navigation and instructions in multiple Indian languages for enhanced accessibility.",
      color: "from-purple-500 to-purple-600",
      onClick: () => handleNavigate("/multilingualvoice")
    },
    {
      icon: AlertTriangle,
      title: "SOS Alerts",
      description: "Emergency assistance with one-tap alerts, instant location sharing, and automated escalation protocols.",
      color: "from-red-500 to-red-600",
      onClick: () => handleNavigate("/sos")
    },
    {
      icon: BarChart3,
      title: "Impact Dashboard",
      description: "Comprehensive analytics with performance metrics, efficiency reports, and actionable insights for managers.",
      color: "from-indigo-500 to-indigo-600",
      onClick: () => handleNavigate("/Impacts")
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 mb-4">Core Features</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Powerful AI-driven tools designed to revolutionize workforce management with intelligent automation, 
            real-time insights, and seamless coordination.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} onClick={feature.onClick} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white overflow-hidden transform hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-blue-900 mb-3">{feature.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  
                  {/* Animated progress bar */}
                  <div className="mt-6">
                    <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${feature.color} rounded-full transition-all duration-1000 group-hover:w-full w-0`}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-blue-50 rounded-full">
            <Brain className="h-5 w-5 text-blue-600 mr-2" />
            <span className="text-blue-800 font-medium">Powered by Advanced AI & Machine Learning</span>
          </div>
        </div>
      </div>
    </section>
  );
}