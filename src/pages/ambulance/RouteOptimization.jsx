import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../services/firebase/config";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { 
  Phone,Navigation, MapPinned, Clock3, Siren, Hospital, TriangleAlert, 
  Activity, Truck, CheckCircle2, ShieldAlert, Radio 
} from "lucide-react";
import { motion } from "framer-motion";
import DriverNavbar from "./DriverNavbar";
import { getOptimizedEmergencyRoute } from "../../services/api/routeApi";

export default function RouteOptimization() {
  const navigate = useNavigate();
  const [emergency, setEmergency] = useState(null);
  const [route, setRoute] = useState({ coordinates: [], distance: "0 km", eta: "0 mins", traffic: "Clear" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen to the specific mission document for this driver
    const q = query(
      collection(db, "emergency_setup"), 
      where("ambulance_assigned", "==", auth.currentUser?.uid), 
      where("status", "!=", "COMPLETED")
    );

    return onSnapshot(q, async (snap) => {
      if (!snap.empty) {
        const data = snap.docs[0].data();
        const emergencyId = snap.docs[0].id;
        setActiveEmergency(data);

        // Routing Logic: Shift target coordinates based on patient state
        const start = [data.current_lat || 13.0827, data.current_lng || 80.2707];
        const end = data.status === "PATIENT_ONBOARD" 
          ? [data.hospital_latitude || 13.0625, data.hospital_longitude || 80.2211] 
          : [data.latitude, data.longitude];
        
        const path = await getOptimizedEmergencyRoute(emergencyId, start, end, data.status);
        setRoute({ 
          coordinates: path.coordinates, 
          distance: path.distance, 
          eta: path.eta, 
          traffic: path.trafficCondition 
        });
      }
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#050816] text-white p-4 md:p-6 pb-28">
      {/* HEADER */}
      <header className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black">AI Route Optimization</h1>
          <p className="text-gray-400 mt-2">Active Mission Phase: {emergency?.status || "STANDBY"}</p>
        </div>
        <div className={`px-5 py-3 rounded-2xl flex items-center gap-3 border ${emergency?.status === "PATIENT_ONBOARD" ? "bg-blue-500/10 border-blue-500/20" : "bg-red-500/10 border-red-500/20"}`}>
          <Navigation className={emergency?.status === "PATIENT_ONBOARD" ? "text-blue-400" : "text-red-400"} />
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400">Nav Status</p>
            <h3 className="font-black text-sm">{emergency?.status || "IDLE"}</h3>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-6 max-w-7xl mx-auto">
        {/* MAP SECTION */}
        <section className="relative h-[500px] rounded-[32px] overflow-hidden border border-white/10 bg-black/40">
          {/* Note: Integrate Leaflet MapContainer here similar to DriverDashboard for true rendering */}
          <div className="w-full h-full flex items-center justify-center text-gray-500">
             [Live Interactive Map Canvas - Polyline Color: {emergency?.status === "PATIENT_ONBOARD" ? "Blue" : "Red"}]
          </div>
          
          {/* Dynamic ETA Overlay */}
          <div className="absolute bottom-5 left-5 bg-black/80 backdrop-blur-md p-5 rounded-2xl border border-white/10">
            <p className="text-[10px] uppercase font-bold text-gray-400">Estimated Arrival</p>
            <h3 className="text-3xl font-black text-white mt-1">{route.eta}</h3>
          </div>
        </section>

        {/* DETAILS SIDEBAR */}
        <aside className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Siren className="text-red-500" /> Mission Telemetry</h2>
            <div className="space-y-4">
              <InfoItem label="Current Target" value={emergency?.status === "PATIENT_ONBOARD" ? (emergency.hospital_name || "Trauma Hub") : "Accident Scene"} />
              <InfoItem label="Distance" value={route.distance} />
              <InfoItem label="Traffic Condition" value={route.traffic} />
              <InfoItem label="Severity Level" value={emergency?.severity || "N/A"} />
            </div>
          </div>

          {/* DYNAMIC QUICK ACTIONS */}
          <div className="grid grid-cols-3 gap-3">
             <QuickButton icon={<Phone size={20} />} label="Call Ward" />
             <QuickButton icon={<Truck size={20} />} label="Towing" />
             <QuickButton icon={<ShieldAlert size={20} />} label="Police" />
          </div>

          <button 
            onClick={() => navigate("/status-update")}
            className="w-full bg-red-600 hover:bg-red-700 transition rounded-2xl py-4 font-black flex items-center justify-center gap-2 shadow-lg shadow-red-500/20"
          >
            <CheckCircle2 size={20} /> Confirm Milestone
          </button>
        </aside>
      </div>
      <DriverNavbar />
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="flex items-center justify-between bg-black/30 p-4 rounded-2xl border border-white/5">
      <p className="text-sm text-gray-400">{label}</p>
      <h3 className="font-bold text-sm">{value}</h3>
    </div>
  );
}

function QuickButton({ icon, label }) {
  return (
    <button className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl py-4 flex flex-col items-center gap-2 transition">
      {icon}
      <span className="text-[10px] font-bold uppercase">{label}</span>
    </button>
  );
}