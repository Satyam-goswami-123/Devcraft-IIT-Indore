import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { HeroSection } from "./components/HeroSection";
import { WorkforceTypesSection } from "./components/WorkforceTypesSection";
import { CoreFeaturesSection } from "./components/CoreFeaturesSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import MapplsIntegrationSection from "./components/MapplsIntegrationSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { Footer } from "./components/Footer";

import SanitationWorkers from "./components/SanitationWorkers";
import DeliveryAgents from "./components/DeliveryAgents";
import EventVolunteers from "./components/EventVolunteers";
import LiveTraking from "./components/LiveTraking";
import AITaskAssistant from "./components/AITaskAssistant"; 
import Sos from "./components/Sos";
import ImpactDashboard from "./components/ImpactDashboard";
import AdminLogin from "./components/AdminLogin";
import Geofancing from "./components/Geofancing";

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        {/* Agar login nahi hai to login page pe bhej do */}
        {!isLoggedIn ? (
          <Route path="*" element={<AdminLoginWrapper setIsLoggedIn={setIsLoggedIn} />} />
        ) : (
          <>
            <Route
              path="/"
              element={
                <div className="min-h-screen bg-white">
                  <HeroSection />
                  <WorkforceTypesSection />
                  <CoreFeaturesSection />
                  <HowItWorksSection />
                  <TestimonialsSection />
                  <Footer />
                </div>
              }
            />
            <Route path="/sanitation-workers" element={<SanitationWorkers />} />
            <Route path="/event-volunteers" element={<EventVolunteers />} />
            <Route path="/delivery-agents" element={<DeliveryAgents />} />
            <Route path="/live-tracking" element={<LiveTraking />} />
            <Route path="/aitaskAssistant" element={<AITaskAssistant />} />
            <Route path="/sos" element={<Sos />} />
            <Route path="/Impacts" element={<ImpactDashboard />} />
            <Route path="/multilingualvoice" element={<MapplsIntegrationSection />} />
            <Route path="/geofencing" element={<Geofancing />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </Router>
  );
};

// Wrapper jo login ke baad state update karega
const AdminLoginWrapper: React.FC<{ setIsLoggedIn: (val: boolean) => void }> = ({ setIsLoggedIn }) => {
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
};

export default App;
