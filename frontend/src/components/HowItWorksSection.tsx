import { Card, CardContent } from "./ui/card";
import { 
  UserCheck, 
  Navigation, 
  CheckCircle, 
  BarChart, 
  ArrowRight 
} from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: UserCheck,
      title: "Manager Assigns Task",
      description: "Managers create and assign tasks through the intuitive dashboard with location details and requirements.",
      color: "blue"
    },
    {
      number: "02", 
      icon: Navigation,
      title: "Agent Receives Route",
      description: "AI calculates optimal routes and sends them to field agents with voice guidance in their preferred language.",
      color: "orange"
    },
    {
      number: "03",
      icon: CheckCircle,
      title: "Task Auto-Confirmed",
      description: "Geo-fencing technology automatically confirms task completion when agents reach designated locations.",
      color: "green"
    },
    {
      number: "04",
      icon: BarChart,
      title: "Dashboard Updates",
      description: "Real-time updates flow to the central dashboard with analytics, progress tracking, and performance insights.",
      color: "purple"
    }
  ];

  const colorVariants = {
    blue: {
      bg: "bg-blue-500",
      text: "text-blue-600",
      border: "border-blue-200",
      gradient: "from-blue-500 to-blue-600"
    },
    orange: {
      bg: "bg-orange-500", 
      text: "text-orange-600",
      border: "border-orange-200",
      gradient: "from-orange-500 to-orange-600"
    },
    green: {
      bg: "bg-green-500",
      text: "text-green-600", 
      border: "border-green-200",
      gradient: "from-green-500 to-green-600"
    },
    purple: {
      bg: "bg-purple-500",
      text: "text-purple-600",
      border: "border-purple-200", 
      gradient: "from-purple-500 to-purple-600"
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Simple, automated workflow that transforms manual coordination into intelligent, 
            streamlined operations in just four steps.
          </p>
        </div>
        
        <div className="relative">
          {/* Desktop flow */}
          <div className="hidden lg:flex items-center justify-between mb-8">
            {steps.map((step, index) => {
              const colors = colorVariants[step.color as keyof typeof colorVariants];
              const Icon = step.icon;
              
              return (
                <div key={index} className="flex items-center">
                  <div className="text-center">
                    <div className={`w-16 h-16 rounded-full ${colors.bg} flex items-center justify-center mb-4 mx-auto shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div className={`w-12 h-12 rounded-full border-4 ${colors.border} bg-white flex items-center justify-center mx-auto mb-2`}>
                      <span className={`font-bold ${colors.text}`}>{step.number}</span>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="h-8 w-8 text-gray-400 mx-8" />
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Step cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => {
              const colors = colorVariants[step.color as keyof typeof colorVariants];
              const Icon = step.icon;
              
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white overflow-hidden transform hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    {/* Mobile step indicator */}
                    <div className="lg:hidden mb-6">
                      <div className={`w-16 h-16 rounded-full ${colors.bg} flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className={`w-12 h-12 rounded-full border-4 ${colors.border} bg-white flex items-center justify-center mx-auto`}>
                        <span className={`font-bold ${colors.text}`}>{step.number}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-blue-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    
                    {/* Animated bottom border */}
                    <div className="mt-6">
                      <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${colors.gradient} rounded-full transition-all duration-1000 group-hover:w-full w-0`}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="mt-16 text-center">
            <div className="inline-flex items-center px-8 py-4 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">Real-time synchronization across all steps</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}