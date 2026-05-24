import {
  Ambulance,
  CheckCircle2,
  Clock3,
  HeartPulse,
  Hospital,
  MapPinned,
  Phone,
  ShieldAlert,
  Siren,
  UserRound,
  XCircle,
  Activity,
} from "lucide-react";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

const updates = [
  {
    id: 1,
    title: "On The Way",
    time: "2 mins ago",
    status: "completed",
  },
  {
    id: 2,
    title: "Reached Victim",
    time: "1 min ago",
    status: "active",
  },
  {
    id: 3,
    title: "Patient Onboard",
    time: "Pending",
    status: "pending",
  },
  {
    id: 4,
    title: "Reached Hospital",
    time: "Pending",
    status: "pending",
  },
];

export default function StatusUpdate() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#050816] text-white p-4 md:p-6">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div>
          <h1 className="text-3xl font-bold">Status Updates</h1>

          <p className="text-gray-400 mt-2">
            Live ambulance emergency progress tracking
          </p>
        </div>

        <div className="bg-green-500/15 border border-green-500/20 rounded-2xl px-5 py-3 flex items-center gap-3 w-fit">
          <Activity className="text-green-400" />

          <div>
            <p className="text-sm text-gray-400">Current Status</p>

            <h3 className="font-bold text-green-400">ACTIVE RESPONSE</h3>
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6 mt-8">
        {/* LEFT SECTION */}
        <section className="space-y-6">
          {/* STATUS TIMELINE */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <div className="flex items-center gap-3 mb-8">
              <Siren className="text-red-400" />

              <h2 className="text-2xl font-bold">Emergency Timeline</h2>
            </div>

            <div className="space-y-6">
              {updates.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  {/* STATUS ICON */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center
                      ${
                        item.status === "completed"
                          ? "bg-green-500"
                          : item.status === "active"
                            ? "bg-red-500 animate-pulse"
                            : "bg-white/10"
                      }`}
                    >
                      {item.status === "completed" ? (
                        <CheckCircle2 />
                      ) : item.status === "active" ? (
                        <Ambulance />
                      ) : (
                        <Clock3 />
                      )}
                    </div>

                    {index !== updates.length - 1 && (
                      <div className="w-[2px] h-16 bg-white/10 mt-2" />
                    )}
                  </div>

                  {/* CONTENT */}
                  <div className="flex-1 bg-black/30 border border-white/10 rounded-2xl p-5">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-semibold">{item.title}</h3>

                        <p className="text-gray-400 mt-1">{item.time}</p>
                      </div>

                      <div
                        className={`px-4 py-2 rounded-full text-sm font-medium w-fit
                        ${
                          item.status === "completed"
                            ? "bg-green-500/15 text-green-400 border border-green-500/20"
                            : item.status === "active"
                              ? "bg-red-500/15 text-red-400 border border-red-500/20"
                              : "bg-white/10 text-gray-400 border border-white/10"
                        }`}
                      >
                        {item.status.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* PATIENT STATUS */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <div className="flex items-center gap-3 mb-6">
              <HeartPulse className="text-red-400" />

              <h2 className="text-2xl font-bold">Patient Status</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <InfoCard
                title="Condition"
                value="Critical"
                color="text-red-400"
              />

              <InfoCard title="Conscious" value="No" color="text-yellow-400" />

              <InfoCard title="Patients" value="2" color="text-blue-400" />

              <InfoCard
                title="Blood Loss"
                value="Moderate"
                color="text-pink-400"
              />
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <h2 className="text-2xl font-bold mb-6">Quick Emergency Actions</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <ActionButton
                icon={<Phone />}
                title="Call Hospital"
                bg="bg-blue-500"
                onClick={() => console.log("Calling Hospital...")}
              />

              <ActionButton
                icon={<ShieldAlert />}
                title="Request Police"
                bg="bg-yellow-500"
                onClick={() => console.log("Police requested")}
              />

              {/* FIXED: Directly navigating on click without breaking the grid wrapper */}
              <ActionButton
                icon={<Hospital />}
                title="Transfer Patient"
                bg="bg-green-500"
                onClick={() => navigate("/hospital-transfer")}
              />

              <ActionButton
                icon={<XCircle />}
                title="Cancel Alert"
                bg="bg-red-500"
                onClick={() => navigate("/driver/dashboard")} // Optional: Send back to dashboard on cancel
              />
            </div>
          </div>
        </section>

        {/* RIGHT SECTION */}
        <aside className="space-y-6">
          {/* DRIVER CARD */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <div className="flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/150?img=12"
                alt="driver"
                className="w-16 h-16 rounded-2xl object-cover"
              />

              <div>
                <h3 className="text-xl font-semibold">Driver Arjun</h3>

                <p className="text-sm text-gray-400 mt-1">
                  Ambulance TN-07-RS-2108
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <MiniCard title="ETA" value="6 mins" />

              <MiniCard title="Trips" value="128" />
            </div>
          </div>

          {/* LOCATION */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <div className="flex items-center gap-3 mb-5">
              <MapPinned className="text-red-400" />

              <h2 className="text-2xl font-bold">Emergency Location</h2>
            </div>

            <div className="bg-black/30 border border-white/10 rounded-2xl p-5">
              <p className="text-gray-400">Accident Spot</p>

              <h3 className="text-xl font-semibold mt-2">
                Anna Salai, Chennai
              </h3>

              <div className="mt-5 h-56 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1974&auto=format&fit=crop"
                  alt="map"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* LIVE FEED */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">
            <h2 className="text-2xl font-bold mb-5">Live Feed</h2>

            <div className="space-y-4">
              <FeedItem title="Hospital notified" time="1 min ago" />

              <FeedItem title="Ambulance route optimized" time="3 mins ago" />

              <FeedItem title="Victim location confirmed" time="5 mins ago" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* INFO CARD */
function InfoCard({ title, value, color }) {
  return (
    <div className="bg-black/30 border border-white/10 rounded-2xl p-4">
      <p className="text-sm text-gray-400">{title}</p>

      <h3 className={`text-xl font-bold mt-2 ${color}`}>{value}</h3>
    </div>
  );
}

/* MINI CARD */
function MiniCard({ title, value }) {
  return (
    <div className="bg-black/30 border border-white/10 rounded-2xl p-4">
      <p className="text-sm text-gray-400">{title}</p>

      <h3 className="text-xl font-bold mt-2">{value}</h3>
    </div>
  );
}

/* ACTION BUTTON */
function ActionButton({ icon, title, bg, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`${bg} hover:scale-[1.03] active:scale-[0.98] transition rounded-2xl py-5 px-4 font-semibold flex flex-col items-center justify-center gap-3 w-full`}
    >
      {icon}
      <span className="text-sm">
        {title}
      </span>
    </button>
  );
}

/* FEED ITEM */
function FeedItem({ title, time }) {
  return (
    <div className="flex items-start gap-3 pb-4 border-b border-white/10 last:border-none">
      <div className="w-3 h-3 rounded-full bg-red-500 mt-2 animate-pulse" />

      <div>
        <h4 className="font-medium">{title}</h4>

        <p className="text-sm text-gray-400 mt-1">{time}</p>
      </div>
    </div>
  );
}
