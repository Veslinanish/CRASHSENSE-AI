import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";

// Import Ambulance Perspective Components
import DriverLogin from "./pages/ambulance/DriverLogin";
import DriverSignup from "./pages/ambulance/DriverSignup";
import DriverDashboard from "./pages/ambulance/DriverDashboard";
import EmergencyRequests from "./pages/ambulance/EmergencyRequests";
import RouteOptimization from "./pages/ambulance/RouteOptimization";
import NavigationPage from "./pages/ambulance/NavigationPage";
import StatusUpdate from "./pages/ambulance/StatusUpdate";
import HospitalTransfer from "./pages/ambulance/HospitalTransfer";
import DriverNavbar from "./pages/ambulance/DriverNavbar"; // Import Navbar

// Reusable structural shell that manages page spacing injectors globally
function DriverPanelLayout({ children }) {
  const location = useLocation();
  // Do not display bottom navigation bars on authorization screens
  const hideNavbar = ["/driver/login", "/driver/signup"].includes(location.pathname);

  return (
    <div className="min-h-screen bg-[#050816]">
      <div className={!hideNavbar ? "pb-20" : ""}>
        {children}
      </div>
      {!hideNavbar && <DriverNavbar />}
    </div>
  );
}

export default function App() {
  return (
  
      <Routes>
        {/* Auth Catch & Redirect */}
        <Route path="/" element={<Navigate to="/driver/login" replace />} />
        
        {/* Driver Identity Modules (No Navbars) */}
        <Route path="/driver/login" element={<DriverLogin />} />
        <Route path="/driver/signup" element={<DriverSignup />} />
        
        {/* Core Operation Control Panels wrapped for seamless view injections */}
        <Route path="/driver/dashboard" element={<DriverPanelLayout><DriverDashboard /></DriverPanelLayout>} />
        <Route path="/emergency-requests" element={<DriverPanelLayout><EmergencyRequests /></DriverPanelLayout>} />
        
        {/* Route Planning & In-Transit Engines */}
        <Route path="/route-optimization" element={<DriverPanelLayout><RouteOptimization /></DriverPanelLayout>} />
        <Route path="/navigation" element={<DriverPanelLayout><NavigationPage /></DriverPanelLayout>} />
        <Route path="/status-update" element={<DriverPanelLayout><StatusUpdate /></DriverPanelLayout>} />
        <Route path="/hospital-transfer" element={<DriverPanelLayout><HospitalTransfer /></DriverPanelLayout>} />
      </Routes>
    
  );
}