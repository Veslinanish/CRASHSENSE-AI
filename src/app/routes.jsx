import { Routes, Route } from "react-router-dom";

// Splash & Role Selection
import SplashScreen from "../pages/splash/SplashScreen";
import RoleSelection from "../pages/role-selection/RoleSelection";

// User Pages
import UserLogin from "../pages/user/UserLogin";
import UserSignup from "../pages/user/UserSignup";
import UserDashboard from "../pages/user/UserDashboard";

// Driver Pages
import DriverLogin from "../pages/ambulance/DriverLogin";
import DriverSignup from "../pages/ambulance/DriverSignup";
import DriverDashboard from "../pages/ambulance/DriverDashboard";

// Organization Pages
import OrganizationLogin from "../pages/organization/OrganizationLogin";
import OrganizationDashboard from "../pages/organization/OrganizationDashboard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />

      <Route path="/roles" element={<RoleSelection />} />

      <Route path="/user/login" element={<UserLogin />} />
      <Route path="/user/signup" element={<UserSignup />} />
      <Route path="/user/dashboard" element={<UserDashboard />} />

      <Route path="/driver/login" element={<DriverLogin />} />
      <Route path="/driver/signup" element={<DriverSignup />} />
      <Route path="/driver/dashboard" element={<DriverDashboard />} />

      <Route path="/organization/login" element={<OrganizationLogin />} />
      <Route
        path="/organization/dashboard"
        element={<OrganizationDashboard />}
      />
    </Routes>
  );
}