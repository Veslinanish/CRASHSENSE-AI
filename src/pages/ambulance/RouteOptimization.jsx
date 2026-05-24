import {
  Route,
  MapPinned,
  TrafficCone,
  Clock3,
  Navigation,
  Hospital,
  Siren,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react"; // Added to handle local UI simulation updates

export default function RouteOptimization() {
  const navigate = useNavigate();
  
  // Track state for when the driver requests police clearance intervention
  const [policeRequested, setPoliceRequested] = useState(false);

  return (
    <div className="min-h-screen bg-[#050816] text-white p-4 md:p-6">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            AI Route Optimization
          </h1>
          <p className="text-gray-400 mt-2">
            Fastest emergency response route generated
          </p>
        </div>

        <div className="bg-blue-500/15 border border-blue-500/20 rounded-2xl px-5 py-3 flex items-center gap-3 w-fit">
          <Navigation className="text-blue-400" />
          <div>
            <p className="text-sm text-gray-400">
              AI Navigation
            </p>
            <h3 className="font-bold text-blue-400">
              ACTIVE
            </h3>
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6 mt-8">

        {/* LEFT SECTION */}
        <section className="space-y-6">

          {/* MAP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative h-[500px] rounded-[30px] overflow-hidden border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1974&auto=format&fit=crop"
              alt="route-map"
              className="w-full h-full object-cover opacity-70"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80" />

            {/* ROUTE SVG */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1200 600"
              fill="none"
            >
              <path
                d="M120 520 C320 420 480 340 700 250 C900 180 1020 120 1120 80"
                stroke="rgba(59,130,246,0.9)"
                strokeWidth="6"
                strokeDasharray="18 18"
                strokeLinecap="round"
              />
            </svg>

            {/* ACCIDENT PIN */}
            <div className="absolute bottom-28 left-24">
              <div className="relative">
                <div className="absolute w-20 h-20 rounded-full bg-red-500/30 animate-ping" />
                <div className="relative w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-2xl shadow-[0_0_25px_rgba(239,68,68,0.7)]">
                  🚨
                </div>
              </div>
            </div>

            {/* HOSPITAL */}
            <div className="absolute top-20 right-24">
              <div className="relative">
                <div className="absolute w-20 h-20 rounded-full bg-blue-500/30 animate-pulse" />
                <div className="relative w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-2xl shadow-[0_0_25px_rgba(59,130,246,0.7)]">
                  🏥
                </div>
              </div>
            </div>

            {/* ETA */}
            <div className="absolute bottom-5 left-5 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <p className="text-sm text-gray-400">
                Estimated Arrival
              </p>
              <h3 className="text-3xl font-bold text-blue-400 mt-2">
                5 mins
              </h3>
            </div>
          </motion.div>

          {/* STATUS CARDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatusCard title="Distance" value="2.1 km" icon="📍" />
            <StatusCard title="Traffic" value={policeRequested ? "Clearing" : "Moderate"} icon="🚦" />
            <StatusCard title="AI Confidence" value="98%" icon="🤖" />
            <StatusCard title="Severity" value="Critical" icon="🚨" />
          </div>

          {/* ROUTE DETAILS */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <div className="flex items-center gap-3">
              <Route className="text-blue-400" />
              <h2 className="text-2xl font-bold">
                Optimized Route Details
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <InfoCard icon={<MapPinned size={18} />} label="Accident Area" value="Anna Salai" />
              <InfoCard icon={<Hospital size={18} />} label="Assigned Hospital" value="MMC Chennai" />
              <InfoCard icon={<Clock3 size={18} />} label="Estimated Time" value="5 mins" />
              <InfoCard icon={<TrafficCone size={18} />} label="Traffic Status" value={policeRequested ? "Green Corridor Active" : "Moderate"} />
            </div>
          </div>
        </section>

        {/* RIGHT SECTION */}
        <aside className="space-y-6">

          {/* AI ANALYSIS */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <div className="flex items-center gap-3">
              <Siren className="text-red-400" />
              <h2 className="text-2xl font-bold">
                AI Analysis
              </h2>
            </div>

            <div className="space-y-4 mt-6">
              {policeRequested && (
                <FeedItem title="Police Clearance Request Broadcasted" time="Just now" highlight />
              )}
              <div className="opacity-100"><FeedItem title="Fastest route selected" time="1 min ago" /></div>
              <FeedItem title="Traffic congestion avoided" time="2 mins ago" />
              <FeedItem title="Hospital auto-assigned" time="3 mins ago" />
            </div>
          </div>

          {/* ACTIONS */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <h2 className="text-2xl font-bold">
              Route Actions
            </h2>

            <div className="grid grid-cols-1 gap-4 mt-6">
              {/* Target endpoint: Activates HUD turn-by-turn tracking */}
              <button
                onClick={() => navigate("/navigation")}
                className="bg-red-500 hover:bg-red-600 transition rounded-2xl py-4 font-semibold flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(239,68,68,0.4)]"
              >
                <Navigation size={20} />
                Start Navigation
              </button>

              {/* FIXED: Hooked up state routine to trigger Green Corridor updates */}
              <button 
                onClick={() => setPoliceRequested(true)}
                className={`transition rounded-2xl py-4 font-semibold flex items-center justify-center gap-2 border ${
                  policeRequested 
                    ? "bg-yellow-500/40 border-yellow-400 text-yellow-100" 
                    : "bg-blue-500/20 border-blue-500/30 hover:bg-blue-500/30 text-blue-300"
                }`}
              >
                <ShieldAlert size={20} />
                {policeRequested ? "Clearance Requested" : "Request Police Clearance"}
              </button>

              {/* FIXED: Links route approval directly to the Emergency Progress Matrix */}
              <button 
                onClick={() => navigate("/status-update")}
                className="bg-green-500 hover:bg-green-600 transition rounded-2xl py-4 font-semibold flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={20} />
                Route Confirmed
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* STATUS CARD */
function StatusCard({ title, value, icon }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-[28px] p-5">
      <div className="text-3xl mb-4">{icon}</div>
      <p className="text-sm text-gray-400">{title}</p>
      <h3 className="text-2xl font-bold mt-2">{value}</h3>
    </div>
  );
}

/* INFO CARD */
function InfoCard({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4 bg-black/30 border border-white/10 rounded-2xl p-4">
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <h3 className="font-semibold mt-1">{value}</h3>
      </div>
    </div>
  );
}

/* FEED ITEM */
function FeedItem({ title, time, highlight = false }) {
  return (
    <div className="flex items-start gap-3 pb-4 border-b border-white/10 last:border-none">
      <div className={`w-3 h-3 rounded-full mt-2 animate-pulse ${highlight ? "bg-yellow-400" : "bg-blue-500"}`} />
      <div>
        <h4 className={`font-medium ${highlight ? "text-yellow-400" : "text-white"}`}>{title}</h4>
        <p className="text-sm text-gray-400 mt-1">{time}</p>
      </div>
    </div>
  );
}