import { Routes, Route } from "react-router-dom";

/* SPLASH SCREEN */
import SplashScreen from "../pages/splash/SplashScreen";

/* ROLE SELECTION */
import RoleSelection from "../pages/role-selection/RoleSelection";

/* USER PAGES */
import UserLogin from "../pages/user/UserLogin";
import UserSignup from "../pages/user/UserSignup";
import UserDashboard from "../pages/user/UserDashboard";
import MapPage from "../pages/user/MapPage";
import NearbyServices from "../pages/user/NearbyServices";
import EmergencyContactsPage from "../pages/user/EmergencyContactsPage";
import Settings from "../pages/user/Settings";

/* DRIVER PAGES */
import DriverLogin from "../pages/ambulance/DriverLogin";
import DriverSignup from "../pages/ambulance/DriverSignup";
import DriverDashboard from "../pages/ambulance/DriverDashboard";

/* ORGANIZATION PAGES */
import OrganizationLogin from "../pages/organization/OrganizationLogin";
import OrganizationDashboard from "../pages/organization/OrganizationDashboard";

export default function AppRoutes() {

  return (

    <Routes>

      {/* SPLASH SCREEN */}
      <Route
        path="/"
        element={<SplashScreen />}
      />

      {/* ROLE SELECTION */}
      <Route
        path="/roles"
        element={<RoleSelection />}
      />

      {/* USER AUTH */}
      <Route
        path="/user/login"
        element={<UserLogin />}
      />

      <Route
        path="/user/signup"
        element={<UserSignup />}
      />

      {/* USER DASHBOARD */}
      <Route
        path="/user/dashboard"
        element={<UserDashboard />}
      />

       <Route
       path="/user/map"
       element={<MapPage />}
       />

      {/* USER SERVICES */}
      <Route
        path="/user/services"
        element={<NearbyServices />}
      />

      {/* USER CONTACTS */}
      <Route
        path="/user/contacts"
        element={<EmergencyContactsPage />}
      />

      <Route
      path="/user/settings"
      element={<Settings />}
      />

      {/* DRIVER AUTH */}
      <Route
        path="/driver/login"
        element={<DriverLogin />}
      />

      <Route
        path="/driver/signup"
        element={<DriverSignup />}
      />

      {/* DRIVER DASHBOARD */}
      <Route
        path="/driver/dashboard"
        element={<DriverDashboard />}
      />

      {/* ORGANIZATION AUTH */}
      <Route
        path="/organization/login"
        element={<OrganizationLogin />}
      />

      {/* ORGANIZATION DASHBOARD */}
      <Route
        path="/organization/dashboard"
        element={<OrganizationDashboard />}
      />

    </Routes>
  );
}