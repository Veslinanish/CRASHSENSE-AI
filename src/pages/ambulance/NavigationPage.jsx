import {
  Navigation,
  MapPinned,
  Clock3,
  Siren,
  Phone,
  Hospital,
  ShieldAlert,
  TrafficCone,
  CheckCircle2,
} from "lucide-react";

import { motion } from "framer-motion";

export default function NavigationPage() {
  return (
    <div className="min-h-screen bg-[#050816] text-white p-4 md:p-6">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold">
            Live Navigation
          </h1>

          <p className="text-gray-400 mt-2">
            AI powered emergency ambulance navigation
          </p>
        </div>

        <div className="bg-green-500/15 border border-green-500/20 rounded-2xl px-5 py-3 flex items-center gap-3 w-fit">

          <Navigation className="text-green-400" />

          <div>
            <p className="text-sm text-gray-400">
              Navigation Status
            </p>

            <h3 className="font-bold text-green-400">
              ACTIVE
            </h3>
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-6 mt-8">

        {/* LEFT */}
        <section className="space-y-6">

          {/* MAP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative h-[550px] rounded-[30px] overflow-hidden border border-white/10 bg-[#0b1120]"
          >

            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1974&auto=format&fit=crop"
              alt="map"
              className="absolute inset-0 w-full h-full object-cover opacity-70"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80" />

            {/* ROUTE */}
            <svg
              className="absolute inset-0 w-full h-full z-10"
              viewBox="0 0 1200 600"
              fill="none"
            >
              <path
                d="M100 520 C300 420 500 330 700 250 C900 180 1000 120 1120 70"
                stroke="rgba(59,130,246,0.9)"
                strokeWidth="6"
                strokeDasharray="15 15"
                strokeLinecap="round"
              />
            </svg>

            {/* HOSPITAL PIN */}
            <div className="absolute top-20 right-28 z-20">

              <div className="relative">

                <div className="absolute w-24 h-24 rounded-full bg-blue-500/30 animate-ping" />

                <div className="relative w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(59,130,246,0.7)]">
                  🏥
                </div>
              </div>
            </div>

            {/* AMBULANCE */}
            <div className="absolute bottom-24 left-24 z-20">

              <div className="relative">

                <div className="absolute w-20 h-20 rounded-full bg-red-500/30 animate-pulse" />

                <div className="relative w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(239,68,68,0.7)]">
                  🚑
                </div>
              </div>
            </div>

            {/* MAP FLOAT BUTTONS */}
            <div className="absolute top-5 right-5 flex flex-col gap-3 z-20">

              {["📍", "🗺️", "📡"].map((item, index) => (
                <button
                  key={index}
                  className="w-14 h-14 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition text-xl"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* ETA CARD */}
            <div className="absolute bottom-5 left-5 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-5 z-20">

              <p className="text-sm text-gray-400">
                Estimated Arrival
              </p>

              <h3 className="text-3xl font-bold text-blue-400 mt-2">
                5 mins
              </h3>
            </div>
          </motion.div>

          {/* QUICK STATUS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

            <StatusCard
              title="Distance"
              value="2.1 km"
              icon="📍"
            />

            <StatusCard
              title="Traffic"
              value="Moderate"
              icon="🚦"
            />

            <StatusCard
              title="Patients"
              value="2"
              icon="🧑"
            />

            <StatusCard
              title="Severity"
              value="Critical"
              icon="🚨"
            />
          </div>
        </section>

        {/* RIGHT */}
        <aside className="space-y-6">

          {/* EMERGENCY CARD */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">

            <div className="flex items-center gap-3">

              <Siren className="text-red-400" />

              <h2 className="text-2xl font-bold">
                Emergency Details
              </h2>
            </div>

            <div className="space-y-4 mt-6">

              <InfoItem
                icon={<MapPinned size={18} />}
                label="Location"
                value="Anna Salai, Chennai"
              />

              <InfoItem
                icon={<Clock3 size={18} />}
                label="ETA"
                value="5 mins"
              />

              <InfoItem
                icon={<Hospital size={18} />}
                label="Hospital"
                value="Government General Hospital"
              />

              <InfoItem
                icon={<TrafficCone size={18} />}
                label="Traffic"
                value="Moderate"
              />
            </div>
          </div>

          {/* ACTIONS */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">

            <h2 className="text-2xl font-bold">
              Quick Actions
            </h2>

            <div className="grid grid-cols-2 gap-4 mt-6">

              <ActionButton
                icon={<Phone size={20} />}
                label="Call Hospital"
              />

              <ActionButton
                icon={<ShieldAlert size={20} />}
                label="Police"
              />

              <ActionButton
                icon={<Navigation size={20} />}
                label="Re-route"
              />

              <ActionButton
                icon={<CheckCircle2 size={20} />}
                label="Complete"
              />
            </div>
          </div>

          {/* LIVE FEED */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">

            <h2 className="text-2xl font-bold">
              Live Navigation Feed
            </h2>

            <div className="space-y-4 mt-6">

              <FeedItem
                title="Navigation started"
                time="1 min ago"
              />

              <FeedItem
                title="Traffic optimized route selected"
                time="2 mins ago"
              />

              <FeedItem
                title="Hospital notified"
                time="4 mins ago"
              />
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
    <div className="bg-white/5 border border-white/10 rounded-[28px] p-5 backdrop-blur-xl">

      <div className="text-3xl mb-4">
        {icon}
      </div>

      <p className="text-sm text-gray-400">
        {title}
      </p>

      <h3 className="text-2xl font-bold mt-2">
        {value}
      </h3>
    </div>
  );
}

/* INFO ITEM */
function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4 bg-black/30 border border-white/10 rounded-2xl p-4">

      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
        {icon}
      </div>

      <div>
        <p className="text-sm text-gray-400">
          {label}
        </p>

        <h3 className="font-semibold mt-1">
          {value}
        </h3>
      </div>
    </div>
  );
}

/* ACTION BUTTON */
function ActionButton({ icon, label }) {
  return (
    <button className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-blue-500 hover:border-blue-500 transition flex flex-col items-center gap-3">

      {icon}

      <span className="text-sm font-medium">
        {label}
      </span>
    </button>
  );
}

/* FEED ITEM */
function FeedItem({ title, time }) {
  return (
    <div className="flex items-start gap-3 pb-4 border-b border-white/10 last:border-none">

      <div className="w-3 h-3 rounded-full bg-blue-500 mt-2 animate-pulse" />

      <div>
        <h4 className="font-medium">
          {title}
        </h4>

        <p className="text-sm text-gray-400 mt-1">
          {time}
        </p>
      </div>
    </div>
  );
}