import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../services/firebase/config";
import { collection, query, where, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { MapContainer, TileLayer, Marker, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import {Truck, Navigation, MapPinned, Clock3, Siren, Phone, Hospital, TriangleAlert, Activity, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import DriverNavbar from "./DriverNavbar";
import { getOptimizedEmergencyRoute } from "../../services/api/routeApi";

// Leaflet Icon Setup
const ambulanceIcon = new L.Icon({ iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png", iconSize: [36, 36] });
const hospitalIcon = new L.Icon({ iconUrl: "https://cdn-icons-png.flaticon.com/512/3063/3063198.png", iconSize: [36, 36] });

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => { if (center) map.setView(center, 14); }, [center, map]);
  return null;
}

export default function NavigationPage() {
  const navigate = useNavigate();
  const [emergency, setEmergency] = useState(null);
  const [route, setRoute] = useState({ coordinates: [], distance: "0 km", eta: "0 mins" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "emergency_setup"), where("ambulance_assigned", "==", auth.currentUser?.uid), where("status", "!=", "COMPLETED"));
    return onSnapshot(q, async (snap) => {
      if (!snap.empty) {
        const data = snap.docs[0].data();
        setEmergency({ id: snap.docs[0].id, ...data });
        
        // Dynamic Routing: If patient onboarded, route to hospital. Else route to accident site.
        const start = [data.current_lat || 13.0827, data.current_lng || 80.2707];
        const end = data.status === "PATIENT_ONBOARD" ? [13.0625, 80.2211] : [data.latitude, data.longitude];
        
        const path = await getOptimizedEmergencyRoute(start, end);
        setRoute(path);
      }
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#050816] text-white p-4 md:p-6 pb-28">
      {/* HEADER */}
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-black">Live Navigation</h1>
          <p className="text-gray-400">Status: {emergency?.status || "STANDBY"}</p>
        </div>
        <div className="bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-xl flex items-center gap-2">
          <Navigation className="text-green-400 animate-pulse" />
          <span className="font-bold text-green-400">ACTIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-6 mt-8 max-w-7xl mx-auto">
        {/* MAP SECTION */}
        <section className="relative h-[500px] rounded-[30px] overflow-hidden border border-white/10">
          <MapContainer center={[13.0827, 80.2707]} zoom={13} className="h-full w-full">
            <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
            <MapUpdater center={emergency ? [emergency.latitude, emergency.longitude] : [13.0827, 80.2707]} />
            <Marker position={[13.0827, 80.2707]} icon={ambulanceIcon} />
            <Polyline positions={route.coordinates} pathOptions={{ color: "#ef4444", weight: 6, dashArray: "10" }} />
          </MapContainer>
          
          <div className="absolute bottom-5 left-5 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/10">
            <p className="text-xs text-gray-400 uppercase font-bold">Estimated Arrival</p>
            <h3 className="text-3xl font-black text-blue-400">{route.eta}</h3>
          </div>
        </section>

        {/* DETAILS SIDEBAR */}
        <aside className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Siren className="text-red-500" /> Mission Details</h2>
            <div className="space-y-4">
              <InfoItem label="Destination" value={emergency?.status === "PATIENT_ONBOARD" ? (emergency.hospital_name || "Trauma Center") : "Accident Scene"} />
              <InfoItem label="Distance" value={route.distance} />
              <InfoItem label="Severity" value={emergency?.severity || "N/A"} />
            </div>
          </div>

          {/* DYNAMIC ACTIONS */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <h2 className="text-xl font-bold mb-4">Quick Support</h2>
            <div className="grid grid-cols-3 gap-3">
              <ActionButton icon={<Siren size={20} />} label="Police" />
              <ActionButton icon={<Truck size={20} />} label="Towing" />
              <ActionButton icon={<Hospital size={20} />} label="Trauma" />
            </div>
          </div>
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
      <h3 className="font-bold">{value}</h3>
    </div>
  );
}

function ActionButton({ icon, label }) {
  return (
    <button className="bg-white/5 hover:bg-red-500/20 border border-white/10 rounded-2xl py-4 flex flex-col items-center gap-2 transition">
      {icon}
      <span className="text-xs">{label}</span>
    </button>
  );
}