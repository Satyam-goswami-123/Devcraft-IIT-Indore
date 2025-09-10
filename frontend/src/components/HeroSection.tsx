import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight, Play } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjBtYXAlMjBuZXR3b3JrfGVufDF8fHx8MTc1NjU4NTcxNXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Abstract digital map network"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Floating route lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-1 bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-60 animate-float"></div>
        <div className="absolute top-2/3 right-1/3 w-48 h-1 bg-gradient-to-r from-transparent via-blue-300 to-transparent opacity-40 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-orange-300 to-transparent opacity-50 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 bg-orange-500/20 text-orange-300 rounded-full backdrop-blur-sm border border-orange-400/30 mb-6">
            AI + Mappls Integration
          </span>
        </div>
        
        <h1 className="text-white mb-6 max-w-4xl mx-auto text-5xl md:text-7xl font-bold leading-tight">
          Smart Workforce.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
            Smarter Routing.
          </span>
        </h1>
        
        <p className="text-blue-100 mb-12 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
          AI + Mappls-powered automation for delivery, sanitation, and event teams. 
          Optimize routes, track progress, and boost efficiency in real-time.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          
          
          <Button 
            variant="outline" 
            size="lg"
            className="border-blue-300 text-blue-100 hover:bg-blue-800/50 px-8 py-4 text-lg font-semibold rounded-lg backdrop-blur-sm transition-all duration-300"
          >
            View Dashboard
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="text-blue-100">
            <div className="text-3xl font-bold text-orange-400 mb-2">30%</div>
            <div className="text-sm">Faster Delivery Times</div>
          </div>
          <div className="text-blue-100">
            <div className="text-3xl font-bold text-orange-400 mb-2">25%</div>
            <div className="text-sm">Reduced Fuel Usage</div>
          </div>
          <div className="text-blue-100">
            <div className="text-3xl font-bold text-orange-400 mb-2">40%</div>
            <div className="text-sm">Improved Task Accuracy</div>
          </div>
        </div>
      </div>
    </section>
  );
}