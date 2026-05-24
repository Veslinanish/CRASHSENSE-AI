import {
  Bell,
  ShieldCheck,
  Siren,
  Phone,
  Users,
  FileText,
  Home,
  ClipboardList,
  Hospital,
  User,
  Navigation,
  Layers,
  LocateFixed,
  Ambulance,
  Activity,
  ChevronRight,
  MapPinned,
} from "lucide-react";

import { motion } from "framer-motion";

export default function PremiumAmbulanceDashboard() {
  return (
    <div className="bg-black min-h-screen flex justify-center items-center overflow-hidden font-[Inter]">
      
      {/* MOBILE FRAME */}
      <div className="relative w-[390px] h-[844px] bg-black overflow-hidden rounded-[40px] border border-white/10 shadow-[0_0_60px_rgba(255,0,0,0.12)]">

        {/* MAP */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1974&auto=format&fit=crop')",
          }}
        />

        {/* MAP OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black" />

        {/* RADIAL LIGHT */}
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-red-500/10 blur-3xl rounded-full" />

        {/* TOP BAR */}
        <div className="absolute top-0 left-0 w-full z-20 px-5 pt-6">

          <div className="flex justify-between items-center">

            {/* ONLINE */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl"
            >
              <div className="relative">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-50" />
              </div>

              <div>
                <p className="text-xs text-gray-400">Dispatch Status</p>
                <p className="font-semibold tracking-wide">ONLINE</p>
              </div>
            </motion.div>

            {/* NOTIFICATION */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative backdrop-blur-2xl bg-white/5 border border-white/10 p-4 rounded-2xl"
            >
              <Bell size={22} />

              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold">
                3
              </div>
            </motion.div>
          </div>
        </div>

        {/* SIDE FLOAT BUTTONS */}
        <div className="absolute right-4 top-[240px] z-20 flex flex-col gap-4">

          {[
            <LocateFixed size={22} />,
            <Layers size={22} />,
          ].map((icon, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 rounded-2xl backdrop-blur-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-xl"
            >
              {icon}
            </motion.button>
          ))}
        </div>

        {/* MAP PIN */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="absolute top-[250px] left-[160px] z-10"
        >
          <div className="relative">
            <div className="w-20 h-20 bg-red-500/20 blur-2xl rounded-full absolute inset-0" />

            <div className="relative bg-red-500 p-4 rounded-full shadow-[0_0_35px_rgba(255,0,0,0.6)]">
              <MapPinned size={28} />
            </div>
          </div>
        </motion.div>

        {/* ROUTE LINE */}
        <svg
          className="absolute inset-0 w-full h-full z-10"
          viewBox="0 0 390 844"
          fill="none"
        >
          <path
            d="M190 720 C220 650 150 580 190 500 C240 390 180 330 190 270"
            stroke="rgba(255,0,0,0.6)"
            strokeWidth="4"
            strokeDasharray="10 10"
            strokeLinecap="round"
          />
        </svg>

        {/* BOTTOM SECTION */}
        <div className="absolute bottom-0 left-0 w-full z-20 px-4 pb-4">

          {/* STATUS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-3xl bg-white/5 border border-white/10 rounded-[28px] p-4 shadow-[0_0_40px_rgba(255,255,255,0.04)]"
          >

            <div className="grid grid-cols-3 gap-3">

              <StatusCard
                icon={<Ambulance className="text-red-400" />}
                title="AI Detection"
                value="Active"
              />

              <StatusCard
                icon={<Navigation className="text-blue-400" />}
                title="Monitoring"
                value="ON"
              />

              <StatusCard
                icon={<ShieldCheck className="text-green-400" />}
                title="Safety"
                value="Stable"
              />
            </div>
          </motion.div>

          {/* INCIDENT CARD */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-4 rounded-[32px] border border-red-500/20 bg-gradient-to-br from-[#111827]/95 to-[#0B1220]/95 backdrop-blur-3xl overflow-hidden shadow-[0_0_60px_rgba(255,0,0,0.12)]"
          >

            {/* HEADER */}
            <div className="p-5">

              <div className="flex justify-between items-start">

                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/20 text-red-400 text-xs tracking-wide">
                    <Activity size={14} />
                    ACTIVE INCIDENT
                  </div>

                  <h1 className="text-[28px] font-bold mt-4 leading-tight">
                    Severe Collision
                  </h1>

                  <p className="text-gray-400 mt-1">
                    Anna Salai, Chennai
                  </p>
                </div>

                <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-2xl text-sm font-medium">
                  CRITICAL
                </div>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-4 gap-4 mt-8">

                <Info label="Distance" value="1.8km" color="text-red-400" />
                <Info label="ETA" value="5 min" />
                <Info label="Traffic" value="Moderate" color="text-yellow-400" />
                <Info label="Patients" value="2" />
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 mt-8">

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 bg-red-500 rounded-2xl py-4 flex items-center justify-center gap-2 font-semibold shadow-[0_0_30px_rgba(255,0,0,0.35)]"
                >
                  <Navigation size={20} />
                  Navigate
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl py-4 font-semibold"
                >
                  Notify Hospital
                </motion.button>
              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="border-t border-white/5 p-5">

              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">
                  Quick Actions
                </h3>

                <ChevronRight size={18} className="text-gray-500" />
              </div>

              <div className="grid grid-cols-4 gap-3">

                <ActionButton
                  icon={<Siren size={24} className="text-red-400" />}
                  text="Siren"
                />

                <ActionButton
                  icon={<Phone size={24} />}
                  text="Call"
                />

                <ActionButton
                  icon={<Users size={24} />}
                  text="Broadcast"
                />

                <ActionButton
                  icon={<FileText size={24} />}
                  text="Report"
                />
              </div>
            </div>
          </motion.div>

          {/* NAVBAR */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 rounded-full backdrop-blur-3xl bg-white/5 border border-white/10 px-6 py-4 flex justify-between items-center"
          >

            <NavItem icon={<Home size={22} />} label="Home" active />

            <NavItem
              icon={<ClipboardList size={22} />}
              label="Cases"
            />

            <motion.button
              whileTap={{ scale: 0.92 }}
              className="bg-red-500 p-5 rounded-full -mt-12 shadow-[0_0_40px_rgba(255,0,0,0.5)]"
            >
              <Ambulance size={28} />
            </motion.button>

            <NavItem
              icon={<Hospital size={22} />}
              label="Hospitals"
            />

            <NavItem icon={<User size={22} />} label="Profile" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* STATUS CARD */
function StatusCard({ icon, title, value }) {
  return (
    <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
      <div className="mb-3">{icon}</div>

      <p className="text-[11px] text-gray-400">
        {title}
      </p>

      <p className="font-semibold mt-1">
        {value}
      </p>
    </div>
  );
}

/* INFO */
function Info({ label, value, color }) {
  return (
    <div>
      <p className="text-xs text-gray-500">
        {label}
      </p>

      <p className={`text-xl font-bold mt-1 ${color || "text-white"}`}>
        {value}
      </p>
    </div>
  );
}

/* ACTION BUTTON */
function ActionButton({ icon, text }) {
  return (
    <motion.button
      whileTap={{ scale: 0.94 }}
      className="bg-white/5 border border-white/5 rounded-2xl py-4 flex flex-col items-center gap-2"
    >
      {icon}

      <span className="text-xs text-gray-300">
        {text}
      </span>
    </motion.button>
  );
}

/* NAV ITEM */
function NavItem({ icon, label, active }) {
  return (
    <button
      className={`flex flex-col items-center ${
        active ? "text-red-400" : "text-gray-500"
      }`}
    >
      {icon}

      <span className="text-[10px] mt-1">
        {label}
      </span>
    </button>
  );
}