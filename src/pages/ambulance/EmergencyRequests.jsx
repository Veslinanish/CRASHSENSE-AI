import {
  Siren,
  MapPinned,
  Clock3,
  TriangleAlert,
  Check,
  X,
  Phone,
  Navigation,
} from "lucide-react";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom"; // Add this import

const emergencies = [
  {
    id: 1,
    severity: "Critical",
    location: "Anna Salai, Chennai",
    distance: "2.1 km",
    eta: "5 mins",
    patients: 2,
  },
  {
    id: 2,
    severity: "Moderate",
    location: "T Nagar, Chennai",
    distance: "4.5 km",
    eta: "10 mins",
    patients: 1,
  },
];

export default function EmergencyRequests() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050816] text-white p-4 md:p-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Emergency Requests</h1>

          <p className="text-gray-400 mt-2">
            Live incoming emergency incidents
          </p>
        </div>

        <div className="bg-red-500/15 border border-red-500/20 px-5 py-3 rounded-2xl flex items-center gap-3 w-fit">
          <Siren className="text-red-400" />

          <div>
            <p className="text-sm text-gray-400">Active Emergencies</p>

            <h3 className="font-bold text-lg">12</h3>
          </div>
        </div>
      </div>

      {/* EMERGENCY LIST */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {emergencies.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/10 rounded-[30px] overflow-hidden backdrop-blur-xl"
          >
            {/* TOP */}
            <div className="p-6 border-b border-white/10">
              <div className="flex items-start justify-between">
                <div>
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm
                    ${
                      item.severity === "Critical"
                        ? "bg-red-500/15 text-red-400 border border-red-500/20"
                        : "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20"
                    }`}
                  >
                    <TriangleAlert size={16} />

                    {item.severity}
                  </div>

                  <h2 className="text-2xl font-bold mt-5">Road Accident</h2>

                  <div className="flex items-center gap-2 mt-3 text-gray-400">
                    <MapPinned size={18} />

                    {item.location}
                  </div>
                </div>

                <div className="bg-black/30 rounded-2xl p-4">🚑</div>
              </div>
            </div>

            {/* INFO */}
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4">
                <InfoCard title="Distance" value={item.distance} />

                <InfoCard title="ETA" value={item.eta} />

                <InfoCard title="Patients" value={item.patients} />
              </div>

              {/* ACTIONS */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                // On the 'Accept' button:
                <button
                  onClick={() => navigate("/route-optimization")}
                  className="bg-green-500 hover:bg-green-600 transition rounded-2xl py-4 font-semibold flex items-center justify-center gap-2"
                >
                  <Check size={20} /> Accept
                </button>
                <button className="bg-red-500/15 border border-red-500/30 hover:bg-red-500 transition rounded-2xl py-4 font-semibold flex items-center justify-center gap-2 text-red-300 hover:text-white">
                  <X size={20} />
                  Reject
                </button>
              </div>

              {/* QUICK BUTTONS */}
              <div className="grid grid-cols-3 gap-3 mt-5">
                <QuickButton icon={<Navigation size={18} />} label="Navigate" />

                <QuickButton icon={<Phone size={18} />} label="Call" />

                <QuickButton icon={<Clock3 size={18} />} label="Track" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* INFO CARD */
function InfoCard({ title, value }) {
  return (
    <div className="bg-black/30 border border-white/10 rounded-2xl p-4">
      <p className="text-sm text-gray-400">{title}</p>

      <h3 className="text-xl font-bold mt-2">{value}</h3>
    </div>
  );
}

/* QUICK BUTTON */
function QuickButton({ icon, label }) {
  return (
    <button className="bg-white/5 border border-white/10 rounded-2xl py-4 flex flex-col items-center gap-2 hover:bg-white/10 transition">
      {icon}

      <span className="text-sm">{label}</span>
    </button>
  );
}
