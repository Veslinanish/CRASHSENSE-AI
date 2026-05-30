import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { auth } from "../../services/firebase/config";
import { signOut } from "firebase/auth";
import { LayoutDashboard, Siren, Route, Activity, Hospital, LogOut } from "lucide-react";

export default function DriverNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/driver/dashboard", label: "Panel", icon: <LayoutDashboard size={20} /> },
    { path: "/emergency-requests", label: "Alerts", icon: <Siren size={20} /> },
    { path: "/route-optimization", label: "AI Route", icon: <Route size={20} /> },
    { path: "/status-update", label: "Timeline", icon: <Activity size={20} /> },
    { path: "/hospital-transfer", label: "Handoff", icon: <Hospital size={20} /> },
  ];

  // Secure Sign Out Terminal Routine
  const handleLogoutAction = async () => {
    const confirmation = window.confirm("Are you sure you want to change your status to offline and log out?");
    if (!confirmation) return;
    
    try {
      await signOut(auth);
      navigate("/driver/login");
    } catch (error) {
      console.error("Authentication console signout exception:", error.message);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[1000] bg-white/90 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.02)] px-2 md:px-12">
      <div className="max-w-xl mx-auto flex items-center justify-between py-2.5">
        
        {/* Render Application Core Tab Targets */}
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1.5 py-1 px-3 rounded-xl transition duration-150 relative ${
                isActive 
                  ? "text-red-600 font-bold scale-105" 
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <div className={isActive ? "text-red-600" : "text-slate-400"}>
                {item.icon}
              </div>
              <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
              
              {isActive && (
                <div className="absolute -bottom-1.5 w-6 h-0.5 rounded-full bg-red-600 shadow-sm shadow-red-500" />
              )}
            </button>
          );
        })}

        {/* HUMAN INTERFACE COUPLING: LOGOUT TRIGGER BUTTON */}
        <button
          onClick={handleLogoutAction}
          className="flex flex-col items-center gap-1.5 py-1 px-3 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50/40 transition duration-150"
          title="Sign Out of Fleet Console"
        >
          <LogOut size={20} />
          <span className="text-[10px] font-medium tracking-wide">Log Out</span>
        </button>

      </div>
    </div>
  );
}