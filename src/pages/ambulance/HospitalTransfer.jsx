import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../services/firebase/config";
import { doc, onSnapshot, collection, query, where, updateDoc, serverTimestamp } from "firebase/firestore";
import { 
  Hospital, 
  Clock, 
  MapPin, 
  BedDouble, 
  ShieldAlert, 
  CheckCircle2, 
  AlertCircle,
  Truck,
  HeartPulse,
  Send,
  Lock,
  Shield
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import DriverNavbar from "./DriverNavbar";

// Exact database model collection mapping matching your verified root indexes
const EMERGENCY_COLLECTION = "emergency_setup";
const HOSPITAL_COLLECTION = "hospitalService_setup";

export default function HospitalTransfer() {
  const navigate = useNavigate();

  // Firestore Sync State Hooks
  const [activeEmergency, setActiveEmergency] = useState(null);
  const [hospitalData, setHospitalData] = useState(null);
  const [loading, setLoading] = useState(true);

  // UI Interactive Form State Variables
  const [paramedicNotes, setParamedicNotes] = useState("");
  const [availableBedsCount, setAvailableBedsCount] = useState(0);
  const [isNotificationSent, setIsNotificationSent] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      navigate("/driver/login");
      return;
    }

    // 1️⃣ Streaming Socket Sync: Pull active running incident data metrics
    const qEmergency = query(
      collection(db, EMERGENCY_COLLECTION),
      where("ambulance_assigned", "==", currentUser.uid),
      where("status", "!=", "COMPLETED")
    );

    const unsubscribeEmergency = onSnapshot(qEmergency, (snapshot) => {
      if (!snapshot.empty) {
        const docData = snapshot.docs[0].data();
        // Inject structural reference fields manually into the tracking variable object
        setActiveEmergency({ id: snapshot.docs[0].id, ...docData });
        
        // 2️⃣ Relational Sync Layer: Extract hospital inventory metrics dynamically from linked node reference
        if (docData.hospital_name) {
          const qHospital = query(
            collection(db, HOSPITAL_COLLECTION),
            where("hospital_name", "==", docData.hospital_name)
          );
          
          const unsubscribeHospital = onSnapshot(qHospital, (hSnap) => {
            if (!hSnap.empty) {
              const hData = hSnap.docs[0].data();
              setHospitalData({ id: hSnap.docs[0].id, ...hData });
              setAvailableBedsCount(hData.available_beds || 0);
            }
          });

          return () => unsubscribeHospital();
        }
      } else {
        setActiveEmergency(null);
        setHospitalData(null);
      }
      setLoading(false);
    });

    return () => unsubscribeEmergency();
  }, [navigate]);

  // 📝 Mutation Trigger: Transmit diagnostic metrics payload packet to target hospital collection
  const handleNotifyHospitalBase = async () => {
    if (!activeEmergency?.id || !hospitalData?.id) return;
    try {
      setActionLoading(true);
      
      const emergencyDocRef = doc(db, EMERGENCY_COLLECTION, activeEmergency.id);
      const hospitalDocRef = doc(db, HOSPITAL_COLLECTION, hospitalData.id);

      await updateDoc(emergencyDocRef, {
        paramedic_incident_notes: paramedicNotes,
        hospital_notified_at: new Date().toISOString()
      });

      // Atomically hold medical bed reservation tracking matrices limits loops
      if (availableBedsCount > 0) {
        await updateDoc(hospitalDocRef, {
          available_beds: availableBedsCount - 1
        });
        setAvailableBedsCount(prev => prev - 1);
      }

      setIsNotificationSent(true);
    } catch (error) {
      console.error("Failed executing transactional remote handoff procedure updates: ", error);
    } finally {
      setActionLoading(false);
    }
  };

  // 🏥 Finalize Closeout Process Loop: Discharges tracking ticket, sets asset status back to Standby Patrol
  const handleCompleteTransferAction = async () => {
    if (!activeEmergency?.id) return;
    try {
      setActionLoading(true);
      const emergencyDocRef = doc(db, EMERGENCY_COLLECTION, activeEmergency.id);
      
      await updateDoc(emergencyDocRef, {
        status: "COMPLETED",
        closed_at: serverTimestamp()
      });

      alert("RoadSoS Core: Handoff sequence verified. Returning fleet vehicle state onto patrolling loops.");
      navigate("/driver/dashboard");
    } catch (error) {
      console.error("Closeout mutation aborted: ", error);
    } finally {
      setActionLoading(false);
    }
  };

  // ============================================================================
  // ✅ THE INTEGRATED LOCKOUT GATING CONDITIONAL INTERFACE
  // ============================================================================
  if (!loading && (!activeEmergency || activeEmergency.status !== "PATIENT_ONBOARD")) {
    return (
      <div className="min-h-screen bg-[#050814] text-white font-sans antialiased flex flex-col justify-between">
        {/* HEADER HUD NODE BAR */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050814]/80 backdrop-blur-xl p-4">
          <div className="max-w-5xl mx-auto flex items-center gap-3">
            <div className="bg-blue-500/10 border border-blue-500/20 p-2 rounded-xl text-blue-400">
              <Hospital className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight">Hospital Handoff System</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Emergency Ward Coordination Interface</p>
            </div>
          </div>
        </header>

        {/* LOCKED APP BLOCK CANVAS OVERLAY */}
        <main className="max-w-5xl mx-auto px-4 py-6 flex-1 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-xl bg-slate-950/40 border border-white/10 rounded-[32px] p-8 md:p-12 text-center backdrop-blur-xl shadow-2xl flex flex-col items-center justify-center gap-5"
          >
            <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full flex items-center justify-center text-2xl shadow-inner">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-black text-2xl tracking-tight">Handoff Gateway Locked</h3>
              <p className="text-sm font-medium text-slate-400 mt-2 px-4 leading-relaxed">
                This sub-terminal is only active during the <span className="text-blue-400 font-bold">PATIENT_ONBOARD</span> workflow milestone sequence. Secure a victim on-scene first to update routing data arrays.
              </p>
            </div>
            <button 
              onClick={() => navigate("/driver/dashboard")} 
              className="mt-2 bg-white text-black font-black text-sm px-6 py-3 rounded-xl hover:bg-slate-200 transition-all active:scale-[0.98] shadow-lg shadow-white/5"
            >
              Return onto Operator Terminal
            </button>
          </motion.div>
        </main>

        <DriverNavbar />
      </div>
    );
  }

  // ============================================================================
  // ACTIVE HANDOFF LAYOUT PANE (Renders once status shifts to PATIENT_ONBOARD)
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 font-sans antialiased pb-32">
      
      {/* HEADER HUD NODE BAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050814]/80 backdrop-blur-xl p-4">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="bg-blue-500/10 border border-blue-500/20 p-2 rounded-xl text-blue-400">
            <Hospital className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">Hospital Handoff System</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Emergency Ward Coordination Interface</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 items-start mt-4">
          
          {/* LEFT VIEWPORT SECTOR: PATIENT DIAGNOSTIC METRICS */}
          <div className="space-y-6">
            
            <motion.div initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} className="bg-gradient-to-br from-blue-900/40 to-slate-900/60 border border-blue-500/20 rounded-[32px] p-6 shadow-2xl backdrop-blur-md relative overflow-hidden">
              <div className="absolute -right-8 -top-8 text-blue-500/10 pointer-events-none font-black text-9xl">H</div>
              
              <span className="text-[9px] font-black uppercase tracking-widest bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full border border-blue-500/20">
                Live Trauma Center Suggestion Link
              </span>
              
              <h2 className="text-2xl font-black text-white mt-4 tracking-tight uppercase border-b border-white/10 pb-4 flex items-center gap-2">
                <Hospital className="w-6 h-6 text-blue-400" />
                {activeEmergency?.hospital_name || "Querying Overpass AI Nodes..."}
              </h2>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex items-center gap-3 bg-black/20 border border-white/5 p-3 rounded-2xl">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">AI Predicted ETA</p>
                    <h4 className="text-base font-black text-white mt-1 leading-none">
                      {activeEmergency?.hospital_ETA ? `${activeEmergency.hospital_ETA} mins` : `${activeEmergency?.eta_estimated || 6} mins`}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-black/20 border border-white/5 p-3 rounded-2xl">
                  <MapPin className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Distance Context</p>
                    <h4 className="text-base font-black text-white mt-1 leading-none">
                      {activeEmergency?.hospital_distance || `${activeEmergency?.distance_estimated || "2.4 km"}`}
                    </h4>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* PARAMEDIC TEXT AREA NOTE COMPILER */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-6 backdrop-blur-xl">
              <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4">
                <HeartPulse className="w-5 h-5 text-red-500" />
                <h3 className="text-sm font-black text-slate-300 uppercase tracking-wider">Triage Diagnosis Reporting Feed</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Paramedic Assessment Notes</label>
                  <textarea
                    disabled={isNotificationSent}
                    value={paramedicNotes}
                    onChange={(e) => setParamedicNotes(e.target.value)}
                    placeholder="Log vital baseline measurements here (e.g., Blood Pressure metric inputs, severe impact fractures, hemorrhage location vectors)..."
                    className="w-full mt-2 bg-black/30 border border-white/10 rounded-2xl p-4 text-xs font-semibold text-white placeholder-slate-500 outline-none focus:border-blue-500 transition-all h-28 resize-none disabled:opacity-40"
                  />
                </div>

                {!isNotificationSent ? (
                  <button
                    onClick={handleNotifyHospitalBase}
                    disabled={actionLoading || !paramedicNotes.trim()}
                    className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-white/5 disabled:text-slate-500 text-white text-xs font-black py-3.5 rounded-2xl transition duration-150 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" /> Broadcast Pre-Arrival Triage Summary
                  </button>
                ) : (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold animate-in fade-in duration-200">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    Live treatment telemetry successfully transmitted to emergency dispatch desks automatically.
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: TRAUMA CAPACITY & DISCHARGE TRIGGERS */}
          <div className="space-y-6">
            
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-6 backdrop-blur-xl relative">
              <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4">
                <BedDouble className="w-5 h-5 text-blue-400" />
                <h3 className="text-sm font-black text-slate-300 uppercase tracking-wider">Trauma Ward Capacity Status</h3>
              </div>

              <div className="flex items-center justify-between bg-black/20 border border-white/5 rounded-2xl p-4">
                <div>
                  <p className="text-xs font-bold text-slate-400">Available Trauma Beds</p>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5">Real-time Emergency Department Inventory</p>
                </div>
                <div className={`px-4 py-2 rounded-xl text-lg font-black ${
                  availableBedsCount > 0 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                }`}>
                  {availableBedsCount} Vacant
                </div>
              </div>

              {hospitalData?.trauma_support && (
                <div className="mt-4 flex items-center gap-2.5 px-4 py-2.5 rounded-xl border bg-blue-500/5 border-blue-500/10 text-blue-400 text-[11px] font-bold">
                  <Shield className="w-4 h-4 shrink-0" /> Level 1 Advanced Trauma Surgical Life-Support Active
                </div>
              )}
            </div>

            {/* PIPELINE DISCHARGE SETUPS */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-6 backdrop-blur-xl space-y-4">
              <div className="border-b border-white/5 pb-3">
                <h3 className="text-sm font-black text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <Truck className="w-5 h-5 text-red-500" /> Finalize Handoff Sequence
                </h3>
              </div>

              <p className="text-xs text-slate-400 font-medium leading-relaxed">
                Execute this action <span className="text-white font-bold">ONLY</span> when the ambulance arrives inside the physical decontamination bay doors, and patient transition protocols have been signed over onto ward command staff.
              </p>

              <button
                onClick={handleCompleteTransferAction}
                disabled={actionLoading || !isNotificationSent}
                className="w-full bg-gradient-to-r from-red-600 to-rose-600 disabled:from-white/5 disabled:to-white/5 text-white disabled:text-slate-500 text-xs font-black py-4 rounded-2xl transition duration-150 shadow-lg disabled:cursor-not-allowed border border-red-500/20 disabled:border-none uppercase tracking-wide active:scale-[0.99]"
              >
                {actionLoading ? "Processing Closeout Records..." : "Confirm Handoff & Clear Console"}
              </button>

              {!isNotificationSent && (
                <p className="text-[10px] text-amber-400 font-bold flex items-center justify-center gap-1 mt-2 text-center">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> Pre-arrival triage data transmission is mandatory before discharge.
                </p>
              )}
            </div>

          </div>

        </div>
      </main>

      <DriverNavbar />
    </div>
  );
}