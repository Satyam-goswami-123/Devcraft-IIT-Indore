import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Quote, Star, TrendingUp, Clock, Fuel, Target } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "QuickRoute Pro transformed our delivery operations completely. The AI routing reduced our delivery time by 35% and our customers couldn't be happier.",
      author: "Rajesh Kumar",
      position: "Operations Manager",
      company: "FastDeliver Mumbai",
      rating: 5,
      avatar: "RK"
    },
    {
      quote: "The geo-fencing feature for our sanitation teams has been game-changing. We now have 100% accountability and our efficiency has improved dramatically.",
      author: "Priya Sharma", 
      position: "City Coordinator",
      company: "CleanCity Initiative",
      rating: 5,
      avatar: "PS"
    },
    {
      quote: "Managing 500+ volunteers during our marathon event became effortless with QuickRoute Pro. The multilingual voice guidance was particularly impressive.",
      author: "Anil Mehta",
      position: "Event Director", 
      company: "Delhi Marathon Committee",
      rating: 5,
      avatar: "AM"
    }
  ];

  const impactStats = [
    {
      icon: Clock,
      value: "30%",
      label: "Saved Delivery Time", 
      description: "Faster route optimization and real-time traffic integration",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Fuel,
      value: "25%",
      label: "Reduced Fuel Usage",
      description: "Smart routing algorithms minimize unnecessary travel",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Target,
      value: "40%",
      label: "Improved Task Accuracy",
      description: "Geo-fenced confirmations ensure precise task completion",
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 mb-4">Trusted by Industry Leaders</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See how organizations across India are revolutionizing their workforce management with QuickRoute Pro.
          </p>
        </div>
        
        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="text-center border-0 bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-blue-900 mb-2">{stat.value}</div>
                  <h4 className="text-blue-800 mb-2">{stat.label}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{stat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative border-0 bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
              <CardContent className="p-8">
                <div className="absolute top-4 right-4">
                  <Quote className="h-8 w-8 text-blue-200" />
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-orange-400 text-orange-400" />
                  ))}
                </div>
                
                <blockquote className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-blue-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.position}</div>
                    <Badge variant="outline" className="mt-1 text-xs">
                      {testimonial.company}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-white rounded-full shadow-lg border border-gray-100">
            <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
            <span className="text-gray-700 font-medium">Join 1000+ organizations already using QuickRoute Pro</span>
          </div>
        </div>
      </div>
    </section>
  );
}