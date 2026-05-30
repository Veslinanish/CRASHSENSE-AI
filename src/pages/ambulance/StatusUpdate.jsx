import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../services/firebase/config";
import { collection, query, where, onSnapshot, doc } from "firebase/firestore";
import { 
  CheckCircle2, Circle, Clock3, Ambulance, Activity, 
  Hospital, Siren, Truck, Phone 
} from "lucide-react";
import { motion } from "framer-motion";
import DriverNavbar from "./DriverNavbar";
import { advanceDriverMilestone } from "../../services/api/emergencyApi";

export default function StatusUpdate() {
  const navigate = useNavigate();
  const [activeEmergency, setActiveEmergency] = useState(null);
  const [loading, setLoading] = useState(true);

  const milestones = [
    { id: "ON_THE_WAY", label: "On The Way" },
    { id: "REACHED_VICTIM", label: "Reached Victim" },
    { id: "PATIENT_ONBOARD", label: "Patient Onboard" },
    { id: "COMPLETED", label: "Reached Hospital" },
  ];

  useEffect(() => {
    // ✅ GUARD CLAUSE: Only run query if user is logged in
    const currentUser = auth.currentUser;
    if (!currentUser) {
      navigate("/driver/login");
      return;
    }

    const q = query(
      collection(db, "emergency_setup"),
      where("ambulance_assigned", "==", currentUser.uid),
      where("status", "!=", "COMPLETED")
    );

    return onSnapshot(q, (snap) => {
      if (!snap.empty) {
        setActiveEmergency({ id: snap.docs[0].id, ...snap.docs[0].data() });
      } else {
        setActiveEmergency(null);
      }
      setLoading(false);
    });
  }, [navigate]);

  const handleUpdate = async (statusId) => {
    if (!activeEmergency) return;
    try {
      await advanceDriverMilestone(activeEmergency.id, statusId);
      if (statusId === "COMPLETED") navigate("/driver/dashboard");
    } catch (err) {
      alert("Pipeline update error: " + err.message);
    }
  };

  if (loading) return <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#050816] text-white p-4 md:p-6 pb-28 font-sans antialiased">
      <header className="max-w-4xl mx-auto mb-8">
        <h1 className="text-3xl font-black">Mission Timeline</h1>
        <p className="text-gray-400 mt-2">Real-time status tracking for current operation</p>
      </header>

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl">
          {milestones.map((step, index) => {
            const statusIndex = milestones.findIndex(m => m.id === activeEmergency?.status);
            const isCompleted = statusIndex > index;
            const isActive = activeEmergency?.status === step.id;

            return (
              <div key={step.id} className="relative flex gap-4 mb-8 last:mb-0">
                {index !== milestones.length - 1 && (
                  <div className={`absolute left-7 top-14 w-[2px] h-10 ${isCompleted ? "bg-green-500" : "bg-white/10"}`} />
                )}

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border 
                  ${isCompleted ? "bg-green-500/20 border-green-500/50 text-green-400" : 
                    isActive ? "bg-red-500/20 border-red-500/50 text-red-400 animate-pulse" : "bg-white/5 border-white/10 text-gray-500"}`}>
                  {isCompleted ? <CheckCircle2 /> : isActive ? <Ambulance /> : <Circle />}
                </div>

                <div className="flex-1 pt-2">
                  <h3 className="font-bold text-lg">{step.label}</h3>
                  <button 
                    disabled={!isActive}
                    onClick={() => handleUpdate(step.id)}
                    className={`mt-3 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl transition ${
                      isActive ? "bg-red-600 text-white shadow-lg shadow-red-600/20" : "bg-white/5 text-gray-500"
                    }`}
                  >
                    {isActive ? "Update to Current" : isCompleted ? "Completed" : "Locked"}
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        <aside className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-[32px] p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Activity className="text-blue-400" /> Operational Support</h2>
            <div className="grid grid-cols-2 gap-4">
              <SupportButton icon={<Siren />} label="Police Escort" />
              <SupportButton icon={<Hospital />} label="Trauma Hub" />
              <SupportButton icon={<Truck />} label="Towing" />
              <SupportButton icon={<Phone />} label="Base Station" />
            </div>
          </div>
        </aside>
      </div>
      <DriverNavbar />
    </div>
  );
}

function SupportButton({ icon, label }) {
  return (
    <button className="bg-black/30 border border-white/5 hover:bg-white/5 transition rounded-2xl py-6 flex flex-col items-center gap-3">
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );
}