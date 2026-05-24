import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Import Ambulance Perspective Components from src/pages/ambulance/
import DriverLogin from "./pages/ambulance/DriverLogin";
import DriverSignup from "./pages/ambulance/DriverSignup";
import DriverDashboard from "./pages/ambulance/DriverDashboard";
import EmergencyRequests from "./pages/ambulance/EmergencyRequests";
import RouteOptimization from "./pages/ambulance/RouteOptimization";
import NavigationPage from "./pages/ambulance/NavigationPage";
import StatusUpdate from "./pages/ambulance/StatusUpdate";
import HospitalTransfer from "./pages/ambulance/HospitalTransfer";

export default function App() {
  return (
    
      <Routes>
        {/* Auth Catch & Redirect */}
        <Route path="/" element={<Navigate to="/driver/login" replace />} />
        
        {/* Driver Identity Modules */}
        <Route path="/driver/login" element={<DriverLogin />} />
        <Route path="/driver/signup" element={<DriverSignup />} />
        
        {/* Core Operation Control Dashboards */}
        <Route path="/driver/dashboard" element={<DriverDashboard />} />
        <Route path="/emergency-requests" element={<EmergencyRequests />} />
        
        {/* Route Planning & In-Transit Engine */}
        <Route path="/route-optimization" element={<RouteOptimization />} />
        <Route path="/navigation" element={<NavigationPage />} />
        <Route path="/status-update" element={<StatusUpdate />} />
        <Route path="/hospital-transfer" element={<HospitalTransfer />} />
      </Routes>
 
  );
}
