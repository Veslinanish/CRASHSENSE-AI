import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../services/firebase/config";
// ✅ FIXED: Added doc right here inside your primary, full-production Firestore import block
import { collection, query, where, onSnapshot, doc } from "firebase/firestore";
import { 
  Siren, 
  MapPinned, 
  Clock3, 
  TriangleAlert, 
  Check, 
  X, 
  Phone, 
  Navigation,
  Activity
} from "lucide-react";
import { motion } from "framer-motion";
import { acceptEmergencyIncident, declineEmergencyIncident } from "../../services/api/emergencyApi";
import DriverNavbar from "./DriverNavbar";

// ✅ FIXED: Mapped to your exact root database schema index string
const TARGET_COLLECTION = "emergency_setup";

export default function EmergencyRequests() {
  const navigate = useNavigate();
  const [emergencies, setEmergies] = useState([]);
  const [driverVehicleNo, setDriverVehicleNo] = useState("TN-07-0303");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      navigate("/driver/login");
      return;
    }

    // Grab vehicle info signature from profile node to attach during transactions
    const unsubProfile = onSnapshot(doc(db, "driver_setup", currentUser.uid), (snap) => {
      if (snap.exists()) {
        setDriverVehicleNo(snap.data().ambulance_no || "TN-07-0303");
      }
    });

    // 📡 Live update listener parsing available uncompleted tickets assigned to current uid token
    const emergencyRef = collection(db, TARGET_COLLECTION);
    const liveQuery = query(
      emergencyRef,
      where("ambulance_assigned", "==", currentUser.uid),
      where("status", "!=", "COMPLETED")
    );

    const unsubscribeStream = onSnapshot(liveQuery, (snapshot) => {
      const liveIncidentTickets = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        liveIncidentTickets.push({
          id: doc.id,
          severity: data.severity || "CRITICAL",
          location: data.location_name || "Assigned Coordinates Sector Location",
          distance: data.distance_estimated || "2.1 km",
          eta: data.eta_estimated ? `${data.eta_estimated} mins` : "5 mins",
          patients: data.patient_count || 1,
          emergency_id: data.emergency_id
        });
      });
      setEmergies(liveIncidentTickets);
      setLoading(false);
    }, (error) => {
      console.error("Real-time stream channel exception:", error);
      setLoading(false);
    });

    return () => {
      unsubProfile();
      unsubscribeStream();
    };
  }, [navigate]);

  const handleAcceptAction = async (ticketId) => {
    try {
      const activeUser = auth.currentUser;
      if (!activeUser) return;
      
      // Mutates backend lifecycle status flag indexes inside real-time collection nodes
      await acceptEmergencyIncident(ticketId, activeUser.uid, driverVehicleNo);
      
      // Navigation route transitions seamlessly back onto core telemetry operations center terminal
      navigate("/driver/dashboard");
    } catch (err) {
      alert(`Transaction aborted: ${err.message}`);
    }
  };

  const handleRejectAction = async (ticketId) => {
    try {
      await declineEmergencyIncident(ticketId);
    } catch (err) {
      console.error("Rollback execution trace fault:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white p-4 md:p-6 pb-28 font-sans antialiased">
      
      {/* HUD LEVEL HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
            Live Dispatch Requests Queues
          </h1>
          <p className="text-sm text-slate-400 mt-1 font-medium pl-5">
            Real-time intercept incoming hardware diagnostic telemetry anomalies
          </p>
        </div>

        <div className="bg-red-500/10 border border-red-500/20 px-5 py-3 rounded-2xl flex items-center gap-3 w-fit shadow-md shadow-red-500/5">
          <Siren className="text-red-400 animate-pulse" />
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Assigned Alerts</p>
            <h3 className="font-black text-xl text-white mt-0.5">{emergencies.length} Queue</h3>
          </div>
        </div>
      </div>

      {/* RENDER STACK TARGET BOUNDS */}
      <div className="max-w-7xl mx-auto mt-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-3">
            <Activity className="w-8 h-8 text-red-500 animate-spin" />
            <p className="text-xs font-bold tracking-widest uppercase">Opening live network data channel socket...</p>
          </div>
        ) : emergencies.length === 0 ? (
          <div className="bg-white/5 border border-white/5 rounded-[32px] p-16 text-center text-slate-400 border-dashed max-w-2xl mx-auto flex flex-col items-center justify-center gap-4">
            <div className="text-4xl bg-white/5 p-4 rounded-full border border-white/5 shadow-inner">🛰️</div>
            <div>
              <h3 className="text-white font-black text-lg">Grid Perimeter Secure</h3>
              <p className="text-xs font-medium text-slate-400 mt-1 px-8">No unassigned incident calls attached to your fleet vehicle registration credentials signature right now.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {emergencies.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-xl flex flex-col justify-between"
              >
                {/* INTERACTIVE HEADER LABELS */}
                <div className="p-6 border-b border-white/10 bg-white/[0.01]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        item.severity === "CRITICAL" || item.severity === "Critical"
                          ? "bg-red-500/10 text-red-400 border border-red-500/20"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        <TriangleAlert size={14} />
                        {item.severity} Impact
                      </div>

                      <h2 className="text-xl font-black text-white mt-4 tracking-tight">Vehicular Crash Accident Call</h2>

                      <div className="flex items-center gap-2 mt-2.5 text-xs text-slate-400 font-semibold">
                        <MapPinned size={15} className="text-slate-500 shrink-0" />
                        <span className="truncate max-w-[260px]">{item.location}</span>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-3 rounded-2xl text-xl shadow-inner shadow-black/40">Transient Unit Node 🚑</div>
                  </div>
                </div>

                {/* METRICS & CONSOLE ACTION KEY TRIGGERS */}
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-3">
                    <InfoCard title="Distance" value={item.distance} />
                    <InfoCard title="ETA" value={item.eta} />
                    <InfoCard title="Victims" value={item.patients} />
                  </div>

                  {/* TRANSACTION TRIGGER BUTTON MATRICES */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={() => handleAcceptAction(item.id)}
                      className="bg-white hover:bg-slate-100 text-black text-xs font-black py-3.5 rounded-2xl transition duration-150 flex items-center justify-center gap-1.5 shadow-lg shadow-white/5"
                    >
                      <Check size={16} /> Accept & Route
                    </button>
                    <button
                      onClick={() => handleRejectAction(item.id)}
                      className="bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 text-slate-300 hover:text-red-400 text-xs font-bold py-3.5 rounded-2xl transition duration-150 flex items-center justify-center gap-1.5"
                    >
                      <X size={16} /> Decline
                    </button>
                  </div>

                  {/* SHORTCUT UTILITIESHUD PANEL CHIPS */}
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5">
                    <QuickButton icon={<Navigation size={15} />} label="View Map" />
                    <QuickButton icon={<Phone size={15} />} label="Call Center" />
                    <QuickButton icon={<Clock3 size={15} />} label="Track Logs" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <DriverNavbar />
    </div>
  );
}

function InfoCard({ title, value }) {
  return (
    <div className="bg-black/30 border border-white/5 rounded-2xl p-3.5 text-center shadow-inner">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{title}</p>
      <h3 className="text-base font-black text-white mt-1 tracking-tight">{value}</h3>
    </div>
  );
}

function QuickButton({ icon, label }) {
  return (
    <button className="bg-white/[0.02] border border-white/5 rounded-xl py-2.5 flex flex-col items-center gap-1.5 hover:bg-white/5 transition duration-150">
      <div className="text-slate-400">{icon}</div>
      <span className="text-[10px] font-bold text-slate-300 tracking-wide">{label}</span>
    </button>
  );
}