import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../services/firebase/config"; 
import { doc, onSnapshot, collection, query, where, updateDoc, setDoc } from "firebase/firestore";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import { 
  User, 
  Phone, 
  MapPin, 
  ShieldAlert, 
  Radio,
  Clock,
  Shield,
  Activity,
  CheckCircle2,
  Lock,
  Bell
} from "lucide-react";

// ✅ FIXED: Changed from named import to Default Import (Removed the curly braces)
import DriverNavbar from "./DriverNavbar";

// API Services Framework Integrations
import { getOptimizedEmergencyRoute } from "../../services/api/routeApi";
import { getOptimizedHospitalRecommendation } from "../../services/api/hospitalApi";
import { 
  acceptEmergencyIncident, 
  declineEmergencyIncident, 
  advanceDriverMilestone 
} from "../../services/api/emergencyApi";


// Leaflet default asset initialization workaround
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// ✅ FIXED: Formatted using Leaflet's mandatory 'iconUrl' property configuration pattern
const createCustomMapIcon = (imgUrl, size = 32) => new L.Icon({
  iconUrl: imgUrl,
  iconSize: [size, size],
  iconAnchor: [size / 2, size],
  popupAnchor: [0, -size]
});

const ambulanceIcon = createCustomMapIcon("https://cdn-icons-png.flaticon.com/512/684/684908.png", 36);
const accidentIcon = createCustomMapIcon("https://cdn-icons-png.flaticon.com/512/564/564619.png", 38);
const secondaryAmbulanceIcon = createCustomMapIcon("https://cdn-icons-png.flaticon.com/512/3448/3448512.png", 28);
const policeHubIcon = createCustomMapIcon("https://cdn-icons-png.flaticon.com/512/2599/2599920.png", 30);
const towingHubIcon = createCustomMapIcon("https://cdn-icons-png.flaticon.com/512/2438/2438435.png", 30);

// Safeguarded Map Camera Adjustment Driver
function MapViewportController({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center && Array.isArray(center) && center[0] !== 0 && map) {
      try {
        map.setView(center, 14, { animate: true, duration: 1.2 });
      } catch (err) {
        console.warn("Leaflet animation rendering race-condition handled cleanly: ", err.message);
      }
    }
  }, [center, map]);
  return null;
}

const triggerDummyIncident = async () => {
  const incidentId = "dummy_id_" + Date.now();
  const newIncident = {
    ambulance_assigned: auth.currentUser.uid, // Assigns it to the currently logged-in driver
    status: "ASSIGNED",
    latitude: 13.0850,
    longitude: 80.2750,
    severity: "CRITICAL",
    location_name: "Mount Road, Chennai",
    user_id: "test_user_123",
    user_confirmed: true,
    emergency_id: incidentId
  };
  
  try {
    await setDoc(doc(db, "emergency_setup", incidentId), newIncident);
    alert("Dummy incident created! Check your alerts or dashboard.");
  } catch (error) {
    console.error("Error creating dummy incident:", error);
  }
};

export default function DriverDashboard() {
  const navigate = useNavigate();

  // Firestore Realtime Target Hooks
  const [driverProfile, setDriverProfile] = useState({ driver_name: "Sushiendar M.", ambulance_no: "TN-07-0303", status: "AVAILABLE" });
  const [activeEmergency, setActiveEmergency] = useState(null);
  const [notificationsCount, setNotificationsCount] = useState(0);

  // Dynamic Level-By-Level Navigation Flow States
  const [navigationRoute, setNavigationRoute] = useState([]);
  const [chips, setChips] = useState({ dist: "0.0 km", eta: "0 mins", traffic: "Clear Flow", loop: "System Patrolling" });
  const [countdownTimer, setCountdownTimer] = useState(15);

  const defaultCenter = [13.0827, 80.2707]; // Chennai Center Coordinates

  // Simulated Inter-agency Support Coordinates (Notebook Sheet 2 Guidelines)
  const backupAmbulanceNodes = [[13.0912, 80.2834], [13.0754, 80.2911]];
  const policeEscortNodes = [[13.0642, 80.2567], [13.0955, 80.2644]];
  const towingVehicleNodes = [[13.0456, 80.2378]];

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      navigate("/driver/login");
      return;
    }

    // 1️⃣ Realtime Listener: Sync Driver Profile Information data models
    const unsubDriver = onSnapshot(doc(db, "driver_setup", currentUser.uid), (snap) => {
      if (snap.exists()) {
        setDriverProfile(snap.data());
      } else {
        // Fallback safety settings to display authenticated user name instantly
        setDriverProfile({ driver_name: currentUser.displayName || "Sushiendar M.", ambulance_no: "TN-07-0303", status: "AVAILABLE" });
      }
    });

    // 2️⃣ Realtime Listener: Sync Active Incidents inside emergency_setup
    const qEmergency = query(
      collection(db, "emergency_setup"),
      where("ambulance_assigned", "==", currentUser.uid),
      where("status", "!=", "COMPLETED")
    );
    const unsubEmergency = onSnapshot(qEmergency, (snapshot) => {
      if (!snapshot.empty) {
        setActiveEmergency(snapshot.docs[0].data());
      } else {
        setActiveEmergency(null);
        setNavigationRoute([]);
        setChips({ dist: "0.0 km", eta: "0 mins", traffic: "Clear Flow", loop: "System Patrolling" });
        setCountdownTimer(15);
      }
    });

    // 3️⃣ Realtime Listener: Sync Notification Badges Indexes
    const qAlerts = query(collection(db, "notifications"), where("receiver_id", "==", currentUser.uid), where("read", "==", "false"));
    const unsubAlerts = onSnapshot(qAlerts, (snap) => setNotificationsCount(snap.size));

    return () => {
      unsubDriver();
      unsubEmergency();
      unsubAlerts();
    };
  }, [navigate]);

  // Emergency Modal Popup Dispatch Alert 15s Timeout Timer
  useEffect(() => {
    if (activeEmergency && activeEmergency.status === "ASSIGNED" && countdownTimer > 0) {
      const clockInterval = setTimeout(() => setCountdownTimer(prev => prev - 1), 1000);
      return () => clearTimeout(clockInterval);
    } else if (countdownTimer === 0 && activeEmergency?.status === "ASSIGNED") {
      declineEmergencyIncident(activeEmergency.emergency_id);
    }
  }, [activeEmergency, countdownTimer]);

  // Level-By-Level Map Vector Pathing and Data Chips State Calculation Matrix
  useEffect(() => {
    if (!activeEmergency || !driverProfile.currentLocation) {
      setChips({ dist: "0.0 km", eta: "0 mins", traffic: "Clear Flow", loop: "System Patrolling" });
      return;
    }

    const processRouteVectorMapping = async (start, end, loopLabel) => {
      const routeMetrics = await getOptimizedEmergencyRoute(activeEmergency.emergency_id, start, end, activeEmergency.status);
      if (routeMetrics) {
        setNavigationRoute(routeMetrics.coordinates);
        setChips({
          dist: routeMetrics.distance,
          textEta: routeMetrics.eta,
          traffic: routeMetrics.trafficCondition,
          loop: loopLabel
        });
      }
    };

    const curAmbulance = [driverProfile.currentLocation.longitude, driverProfile.currentLocation.latitude];
    const curAccident = [activeEmergency.longitude, activeEmergency.latitude];
    const recommendedHospital = [80.2211, 13.0625]; // Fixed Level 1 Trauma coordinates for presentation routing

    switch (activeEmergency.status) {
      case "ASSIGNED":
        setChips({ dist: "2.1 km", textEta: "Ready", traffic: "Analyzing...", loop: "AI Predicted" });
        break;
      case "ON_THE_WAY":
        processRouteVectorMapping(curAmbulance, curAccident, "Ambulance → Scene");
        break;
      case "REACHED_VICTIM":
        setChips({ dist: "0.0 km", textEta: "Arrived", traffic: "On Scene", loop: "Patient Secured" });
        setNavigationRoute([]);
        break;
      case "PATIENT_ONBOARD":
        getOptimizedHospitalRecommendation(activeEmergency.emergency_id, activeEmergency.latitude, activeEmergency.longitude, activeEmergency.severity);
        processRouteVectorMapping(curAccident, recommendedHospital, "Scene → Trauma Hub");
        break;
      default:
        break;
    }
  }, [activeEmergency?.status, driverProfile.currentLocation]);

  const handlePipelineAdvance = async (nextStateValue) => {
    if (!activeEmergency?.emergency_id) return;
    await advanceDriverMilestone(activeEmergency.emergency_id, nextStateValue);
  };

  const ambulancePos = driverProfile?.currentLocation?.latitude 
    ? [driverProfile.currentLocation.latitude, driverProfile.currentLocation.longitude] 
    : defaultCenter;

  const accidentPos = activeEmergency?.latitude ? [activeEmergency.latitude, activeEmergency.longitude] : null;
  const mapActiveFocus = activeEmergency?.status === "PATIENT_ONBOARD" ? [13.0625, 80.2211] : accidentPos || ambulancePos;

  // SEQUENTIAL FLOW LIFECYCLE CONTROLLER (Locks/unlocks buttons step-by-step)
  const getButtonStatus = (buttonType) => {
    if (!activeEmergency) return { disabled: true, styles: "bg-white/5 text-slate-500 opacity-20 cursor-not-allowed border border-white/5" };
    const currentMissionStatus = activeEmergency.status;

    switch (buttonType) {
      case "ON_THE_WAY":
        return currentMissionStatus === "ON_THE_WAY" 
          ? { disabled: false, styles: "bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold shadow-lg shadow-red-500/20 border border-red-400" } 
          : { disabled: true, styles: "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold line-through" };
      
      case "REACHED_VICTIM":
        return currentMissionStatus === "ON_THE_WAY"
          ? { disabled: false, styles: "bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold tracking-wide active:scale-[0.99]" }
          : currentMissionStatus === "REACHED_VICTIM" || currentMissionStatus === "PATIENT_ONBOARD"
          ? { disabled: true, styles: "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold line-through" }
          : { disabled: true, styles: "bg-white/5 text-slate-500 opacity-20 cursor-not-allowed border border-white/5" };
      
      case "PATIENT_ONBOARD":
        return currentMissionStatus === "REACHED_VICTIM"
          ? { disabled: false, styles: "bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold tracking-wide active:scale-[0.99]" }
          : currentMissionStatus === "PATIENT_ONBOARD"
          ? { disabled: true, styles: "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold line-through" }
          : { disabled: true, styles: "bg-white/5 text-slate-500 opacity-20 cursor-not-allowed border border-white/5" };
      
      case "COMPLETED":
        return currentMissionStatus === "PATIENT_ONBOARD"
          ? { disabled: false, styles: "bg-gradient-to-r from-red-600 to-rose-600 text-white font-black animate-pulse shadow-md border border-red-500" }
          : { disabled: true, styles: "bg-white/5 text-slate-500 opacity-20 cursor-not-allowed border border-white/5" };
      
      default:
        return { disabled: true, styles: "bg-white/5 text-slate-500" };
    }
  };

  return (
    <div className="min-h-screen bg-[#070b19] text-slate-100 font-sans antialiased pb-24 selection:bg-red-500 selection:text-white">
      
      {/* GLOWING TERMINAL TOP NAV HEADER */}
      <header className="sticky top-0 z-[1000] border-b border-white/10 bg-[#070b19]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-red-500/10 border border-red-500/20 p-2.5 rounded-2xl text-red-500 shadow-inner">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-white">RoadSoS <span className="text-red-500 font-light">Emergency Core</span></h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Tactical Responders Cluster Node</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-1.5 rounded-full border text-xs font-black uppercase tracking-wider flex items-center gap-2 bg-emerald-500/5 border-emerald-500/20 text-emerald-400 shadow-sm shadow-emerald-500/5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE & ACTIVE
            </div>
            <button className="relative bg-white/5 border border-white/10 p-2.5 rounded-xl hover:bg-white/10 transition shadow-md">
              <Bell className="w-4 h-4 text-slate-300" />
              {notificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[9px] font-black text-white flex items-center justify-center animate-bounce">{notificationsCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* DASHBOARD DISPLAY LAYOUT GRID PLATFORM */}
      <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6 relative">
        
        {/* LEFT COLUMN: INTERACTIVE MAP HUD SPACE */}
        <section className="space-y-6 relative">
          <div className="relative h-[530px] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl bg-[#090e21] z-0">
            <MapContainer center={mapActiveFocus} zoom={14} style={{ width: "100%", height: "100%" }} zoomControl={false}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
              <MapViewportController center={mapActiveFocus} />

              {/* Markers Rendering Loops */}
              <Marker position={ambulancePos} icon={ambulanceIcon} />
              {accidentPos && <Marker position={accidentPos} icon={accidentIcon} />}

              {/* Real-time Multi-agency support asset map overlays */}
              {backupAmbulanceNodes.map((pos, idx) => <Marker key={`sim-amb-${idx}`} position={pos} icon={secondaryAmbulanceIcon} />)}
              {policeEscortNodes.map((pos, idx) => <Marker key={`sim-pol-${idx}`} position={pos} icon={policeHubIcon} />)}
              {towingVehicleNodes.map((pos, idx) => <Marker key={`sim-tow-${idx}`} position={pos} icon={towingHubIcon} />)}

              {navigationRoute.length > 0 && (
                <Polyline positions={navigationRoute} pathOptions={{ color: activeEmergency?.status === "PATIENT_ONBOARD" ? "#3b82f6" : "#ef4444", weight: 5, lineCap: "round" }} />
              )}
            </MapContainer>

            {/* THE 4 LIVE DATA OVERLAY HUD TILES CHIPS */}
            <div className="absolute bottom-4 left-4 right-4 z-[500] grid grid-cols-2 md:grid-cols-4 gap-2.5 pointer-events-auto">
              <MapFloatingChip label="Distance Context" value={activeEmergency ? chips.dist : "0.0 km"} />
              <MapFloatingChip label="Dynamic AI ETA" value={activeEmergency ? chips.textEta : "0 mins"} variantColor="text-red-400" />
              <MapFloatingChip label="Traffic Density" value={activeEmergency ? chips.traffic : "Clear Flow"} variantColor="text-amber-400" />
              <MapFloatingChip label="Verification Loop" value={activeEmergency ? chips.loop : "System Patrolling"} variantColor="text-blue-400" />
            </div>

            {/* HANDWRITTEN REQUIREMENT: BOTTOM LEFT PATIENT LOG DIAGNOSTIC PROFILE CONSOLE CARD OVERLAY */}
            {activeEmergency && activeEmergency.status !== "ASSIGNED" && (
              <div className="absolute top-4 left-4 z-[500] w-80 bg-slate-950/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl animate-in slide-in-from-left-6 duration-200">
                <div className="flex items-center gap-2 text-xs font-black uppercase text-red-400 tracking-wider">
                  <ShieldAlert className="w-4 h-4 animate-pulse" /> Live Patient Diagnostic Record
                </div>
                <div className="mt-3 space-y-1.5 text-xs text-slate-300 font-semibold">
                  <p className="flex justify-between"><span>Victim Hash ID:</span> <span className="text-white font-mono">{activeEmergency.user_id?.substring(0, 10)}</span></p>
                  <p className="flex justify-between"><span>Calculated Severity:</span> <span className="text-red-400 uppercase font-black">{activeEmergency.severity}</span></p>
                  <p className="flex justify-between border-t border-white/5 pt-1.5 mt-1.5"><span>Nearest Trauma Destination:</span> <span className="text-white text-right font-bold truncate max-w-[140px]">{activeEmergency.hospital_name || "Assigning Ideal Center..."}</span></p>
                </div>
                <button 
                  onClick={() => navigate("/organization/login", { state: { targetHospitalName: activeEmergency.hospital_name || "Apollo Hospital Trauma Command Base" } })}
                  className="w-full mt-4 bg-white text-black hover:bg-slate-100 text-xs font-black py-2.5 rounded-xl transition duration-150 shadow-md flex items-center justify-center gap-1"
                >
                  Forward Handoff Data to Hospital ↗
                </button>
              </div>
            )}
          </div>

          {/* TELEMETRY CARDS SUBSECTION BAR CHIPS LAYOUT STATUS BANNER */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <TelemetryCard title="Crash Signal Link" value={activeEmergency?.accident_Detected ? "IMPACT SPOTTED" : "MONITORING"} dynamicStyle={activeEmergency?.accident_Detected} />
            <TelemetryCard title="Active Incident Log" value={activeEmergency && activeEmergency.status !== "COMPLETED" ? "1 Standby" : "0 Standby"} />
            <TelemetryCard title="Triage Tier Level" value="Level 1 Trauma" />
            <TelemetryCard title="Pipeline Execution" value={activeEmergency ? activeEmergency.status : "PATROLLING"} successStyle />
          </div>
        </section>

        {/* RIGHT COLUMN: ACTION HUD PANEL CONTROLS & CHECKPOINT MANAGERS */}
        <aside className="space-y-6">
          
          {/* PROFILE DRIVER PANEL CONTAINER CARD */}
          <div className="bg-white/5 border border-white/10 rounded-[28px] p-5 flex items-center gap-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl shadow-inner">🧑‍✈️</div>
            <div>
              <h3 className="text-base font-black text-white">{driverProfile.driver_name}</h3>
              <p className="text-xs text-slate-400 font-semibold tracking-wide">Ambulance Call-Sign: {driverProfile.ambulance_no}</p>
            </div>
          </div>

          {/* DRIVER INCOMING DISPATCH POPUP CONSOLE MODAL OVERLAY */}
          {activeEmergency && activeEmergency.status === "ASSIGNED" && (
            <div className="bg-gradient-to-br from-rose-600 to-red-700 border border-red-500 rounded-[28px] p-6 shadow-2xl space-y-4 transform scale-100 animate-in fade-in duration-150">
              <div className="flex items-center justify-between border-b border-white/20 pb-4">
                <div>
                  <span className="text-[10px] tracking-widest font-black uppercase text-rose-200">G-Force Sensor Intercept</span>
                  <h4 className="text-xl font-black text-white tracking-tight">{activeEmergency.severity?.toUpperCase()} DISPATCHED</h4>
                </div>
                <div className="bg-white text-red-600 px-3 py-1.5 rounded-xl text-center min-w-[55px]">
                  <p className="text-[9px] font-black uppercase text-red-400 leading-none">Timer</p>
                  <p className="text-base font-black mt-0.5 leading-none">{countdownTimer}s</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => acceptEmergencyIncident(activeEmergency.emergency_id, auth.currentUser.uid, driverProfile.ambulance_no)} className="bg-white text-red-700 hover:bg-rose-50 font-black py-3 rounded-xl transition text-xs shadow-md">
                  Start Navigation
                </button>
                <button onClick={() => declineEmergencyIncident(activeEmergency.emergency_id)} className="bg-red-800 text-white hover:bg-red-900 font-bold py-3 rounded-xl transition text-xs border border-white/10">
                  Decline
                </button>
              </div>
            </div>
          )}

          {/* SEQUENTIAL LOCK AND UNLOCK STATUS CONSOLE CONTROL INTERFACE */}
          <div className="bg-white/5 border border-white/10 rounded-[28px] p-5 shadow-xl">
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3 pl-1 flex items-center gap-2">
                <Activity className="w-4 h-4 text-red-500 animate-pulse" /> Status Flow Accelerator
              </h4>
            </div>
            
            <div className="flex flex-col gap-2.5">
              {/* Milestone Step 1: On The Way */}
              <button 
                disabled={getButtonStatus("ON_THE_WAY").disabled} 
                onClick={() => handlePipelineAdvance("ON_THE_WAY")} 
                className={`w-full py-3.5 px-4 text-xs tracking-wide font-black rounded-xl transition-all duration-150 text-center flex items-center justify-center gap-2 shadow-inner ${getButtonStatus("ON_THE_WAY").styles}`}
              >
                {activeEmergency?.status !== "ASSIGNED" && activeEmergency?.status ? <CheckCircle2 className="w-4 h-4" /> : null}
                On The Way
              </button>

              {/* Milestone Step 2: Reached Victim */}
              <button 
                disabled={getButtonStatus("REACHED_VICTIM").disabled} 
                onClick={() => handlePipelineAdvance("REACHED_VICTIM")} 
                className={`w-full py-3.5 px-4 text-xs tracking-wide font-black rounded-xl transition-all duration-150 text-center flex items-center justify-center gap-2 shadow-inner ${getButtonStatus("REACHED_VICTIM").styles}`}
              >
                {getButtonStatus("REACHED_VICTIM").disabled && activeEmergency?.status !== "ON_THE_WAY" && activeEmergency?.status !== "REACHED_VICTIM" && activeEmergency?.status !== "PATIENT_ONBOARD" ? <Lock className="w-3.5 h-3.5 opacity-30" /> : null}
                {activeEmergency?.status === "REACHED_VICTIM" || activeEmergency?.status === "PATIENT_ONBOARD" ? <CheckCircle2 className="w-4 h-4" /> : null}
                Reached Victim
              </button>

              {/* Milestone Step 3: Patient Onboard */}
              <button 
                disabled={getButtonStatus("PATIENT_ONBOARD").disabled} 
                onClick={() => handlePipelineAdvance("PATIENT_ONBOARD")} 
                className={`w-full py-3.5 px-4 text-xs tracking-wide font-black rounded-xl transition-all duration-150 text-center flex items-center justify-center gap-2 shadow-inner ${getButtonStatus("PATIENT_ONBOARD").styles}`}
              >
                {getButtonStatus("PATIENT_ONBOARD").disabled && activeEmergency?.status !== "REACHED_VICTIM" && activeEmergency?.status !== "PATIENT_ONBOARD" ? <Lock className="w-3.5 h-3.5 opacity-30" /> : null}
                {activeEmergency?.status === "PATIENT_ONBOARD" ? <CheckCircle2 className="w-4 h-4" /> : null}
                Patient Onboard
              </button>

              {/* Milestone Step 4: Reached Hospital (Finalize Closeout) */}
              <button 
                disabled={getButtonStatus("COMPLETED").disabled} 
                onClick={() => handlePipelineAdvance("COMPLETED")} 
                className={`w-full py-3.5 px-4 text-xs tracking-wider font-black rounded-xl transition-all duration-150 text-center flex items-center justify-center gap-2 shadow-inner ${getButtonStatus("COMPLETED").styles}`}
              >
                {getButtonStatus("COMPLETED").disabled ? <Lock className="w-3.5 h-3.5 opacity-30" /> : null}
                Reached Hospital
              </button>
            </div>
          </div>

        </aside>
      </main>

      <DriverNavbar />

      {/* Add this button in your Aside block */}
<button 
  onClick={triggerDummyIncident}
  className="w-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 py-3 rounded-2xl font-black text-xs hover:bg-yellow-500/30 transition"
>
  🔥 Trigger Dummy Emergency
</button>

     
    </div>
  );
}

function MapFloatingChip({ label, value, variantColor = "text-white" }) {
  return (
    <div className="bg-[#0b0f1e]/90 border border-white/10 rounded-2xl p-3 shadow-2xl backdrop-blur-md">
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <h4 className={`text-xs font-black mt-0.5 truncate ${variantColor}`}>{value}</h4>
    </div>
  );
}

function TelemetryCard({ title, value, dynamicStyle, successStyle }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 shadow-sm backdrop-blur-xl">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">{title}</p>
      <h4 className={`text-xs font-black mt-1.5 tracking-tight uppercase ${
        dynamicStyle ? "text-red-500 animate-pulse" : successStyle ? "text-emerald-400 font-extrabold" : "text-white"
      }`}>{value}</h4>
    </div>
  );
}

