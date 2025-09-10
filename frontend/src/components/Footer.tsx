import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  Mail, 
  Phone, 
  Github, 
  Linkedin, 
  Twitter, 
  MapPin,
  Heart,
  ExternalLink
} from "lucide-react";

export function Footer() {
  const footerLinks = {
    Product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "API Documentation", href: "#docs" },
      { name: "Integrations", href: "#integrations" }
    ],
    Company: [
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#careers" },
      { name: "Press Kit", href: "#press" },
      { name: "Contact", href: "#contact" }
    ],
    Resources: [
      { name: "Help Center", href: "#help" },
      { name: "Community", href: "#community" },
      { name: "Blog", href: "#blog" },
      { name: "Status", href: "#status" }
    ],
    Legal: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
      { name: "Data Security", href: "#security" }
    ]
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com/codepulse-collective", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/company/codepulse-collective", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/codepulse_co", label: "Twitter" }
  ];

  return (
    <footer className="bg-blue-900 text-white">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Company info */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">QuickRoute</h3>
              <p className="text-blue-200 mb-4">
                Smart Workforce Automation Platform powered by AI and Mappls integration. 
                Revolutionizing how teams work across delivery, sanitation, and events.
              </p>
              <div className="inline-flex items-center px-4 py-2 bg-orange-500/20 text-orange-300 rounded-full border border-orange-400/30">
                <MapPin className="h-4 w-4 mr-2" />
                Built for India. Powered by AI.
              </div>
            </div>
            
            {/* Contact info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-blue-200">
                <Mail className="h-4 w-4 mr-3" />
                <span>hello@quickroutepro.com</span>
              </div>
              <div className="flex items-center text-blue-200">
                <Phone className="h-4 w-4 mr-3" />
                <span>+91 1800-ROUTE-PRO</span>
              </div>
            </div>
            
            {/* Social links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-blue-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                );
              })}
            </div>
          </div>
          
          {/* Footer links */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="font-semibold mb-4">{category}</h4>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-blue-200 hover:text-white transition-colors duration-200 text-sm"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Newsletter signup */}
        <div className="bg-blue-800/50 rounded-2xl p-8 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-semibold mb-2">Stay Updated</h4>
            <p className="text-blue-200 mb-6">
              Get the latest updates on new features, industry insights, and platform enhancements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-blue-600 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <Separator className="bg-blue-800" />
      
      {/* Bottom footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center text-blue-200 mb-4 md:mb-0">
            <span>© 2024 QuickRoute Pro. Made with</span>
            <Heart className="h-4 w-4 mx-2 text-red-400 fill-current" />
            <span>by</span>
            <a 
              href="https://github.com/codepulse-collective" 
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 font-semibold text-orange-400 hover:text-orange-300 transition-colors duration-200 flex items-center"
            >
              CodePulse Collective
              <ExternalLink className="h-3 w-3 ml-1" />
            </a>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-blue-200">
            <span>Version 1.0.0</span>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}