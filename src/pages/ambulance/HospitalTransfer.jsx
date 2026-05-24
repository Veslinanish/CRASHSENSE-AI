import {
  Hospital,
  Clock3,
  Siren,
  Phone,
  MapPinned,
  FileText,
  CheckCircle2,
  Navigation,
  UserRound,
} from "lucide-react";

import { motion } from "framer-motion";

export default function HospitalTransfer() {
  return (
    <div className="min-h-screen bg-[#050816] text-white p-4 md:p-6">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold">
            Hospital Transfer
          </h1>

          <p className="text-gray-400 mt-2">
            Coordinate emergency patient transfer
          </p>
        </div>

        <div className="bg-red-500/15 border border-red-500/20 rounded-2xl px-5 py-3 flex items-center gap-3 w-fit">
          <Siren className="text-red-400" />

          <div>
            <p className="text-sm text-gray-400">
              Emergency Status
            </p>

            <h3 className="font-bold text-red-400">
              ACTIVE
            </h3>
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6 mt-8">

        {/* LEFT */}
        <section className="space-y-6">

          {/* MAP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative h-[420px] rounded-[30px] overflow-hidden border border-white/10"
          >

            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1974&auto=format&fit=crop"
              alt="map"
              className="w-full h-full object-cover opacity-70"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80" />

            {/* ROUTE */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1200 600"
              fill="none"
            >
              <path
                d="M100 500 C300 400 500 300 700 250 C900 200 1000 150 1100 70"
                stroke="rgba(239,68,68,0.8)"
                strokeWidth="6"
                strokeDasharray="15 15"
                strokeLinecap="round"
              />
            </svg>

            {/* HOSPITAL PIN */}
            <div className="absolute top-20 right-24">
              <div className="relative">

                <div className="absolute w-20 h-20 rounded-full bg-blue-500/30 animate-ping" />

                <div className="relative w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-2xl shadow-[0_0_25px_rgba(59,130,246,0.6)]">
                  🏥
                </div>
              </div>
            </div>

            {/* AMBULANCE */}
            <div className="absolute bottom-24 left-24">
              <div className="relative">

                <div className="absolute w-16 h-16 rounded-full bg-red-500/30 animate-pulse" />

                <div className="relative w-14 h-14 rounded-full bg-red-500 flex items-center justify-center text-xl shadow-[0_0_25px_rgba(239,68,68,0.6)]">
                  🚑
                </div>
              </div>
            </div>

            {/* ETA CARD */}
            <div className="absolute bottom-5 left-5 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
              <p className="text-sm text-gray-400">
                Estimated Arrival
              </p>

              <h3 className="text-2xl font-bold text-blue-400 mt-1">
                6 mins
              </h3>
            </div>
          </motion.div>

          {/* PATIENT INFO */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">

            <div className="flex items-center gap-3">
              <UserRound className="text-red-400" />

              <h2 className="text-2xl font-bold">
                Patient Summary
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">

              <InfoCard
                title="Patients"
                value="2"
              />

              <InfoCard
                title="Severity"
                value="Critical"
              />

              <InfoCard
                title="Blood Loss"
                value="Moderate"
              />

              <InfoCard
                title="Conscious"
                value="No"
              />
            </div>
          </div>

          {/* NOTES */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">

            <div className="flex items-center gap-3 mb-5">
              <FileText className="text-blue-400" />

              <h2 className="text-2xl font-bold">
                Emergency Notes
              </h2>
            </div>

            <textarea
              placeholder="Add patient condition notes..."
              className="w-full h-40 bg-black/30 border border-white/10 rounded-2xl p-4 outline-none resize-none"
            />
          </div>
        </section>

        {/* RIGHT */}
        <aside className="space-y-6">

          {/* HOSPITAL CARD */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">

            <div className="flex items-center gap-3">
              <Hospital className="text-blue-400" />

              <h2 className="text-2xl font-bold">
                Assigned Hospital
              </h2>
            </div>

            <div className="mt-6 space-y-5">

              <HospitalInfo
                icon={<MapPinned size={18} />}
                label="Hospital"
                value="Government General Hospital"
              />

              <HospitalInfo
                icon={<Clock3 size={18} />}
                label="ETA"
                value="6 mins"
              />

              <HospitalInfo
                icon={<Phone size={18} />}
                label="Emergency Contact"
                value="+91 9876543210"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 mt-8">

              <button className="bg-blue-500 hover:bg-blue-600 transition rounded-2xl py-4 font-semibold flex items-center justify-center gap-2">
                <Navigation size={20} />

                Start Navigation
              </button>

              <button className="bg-red-500 hover:bg-red-600 transition rounded-2xl py-4 font-semibold flex items-center justify-center gap-2">
                <Siren size={20} />

                Notify Hospital
              </button>

              <button className="bg-green-500 hover:bg-green-600 transition rounded-2xl py-4 font-semibold flex items-center justify-center gap-2">
                <CheckCircle2 size={20} />

                Transfer Completed
              </button>
            </div>
          </div>

          {/* LIVE STATUS */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6">

            <h2 className="text-2xl font-bold">
              Live Transfer Feed
            </h2>

            <div className="space-y-4 mt-6">

              <FeedItem
                title="Hospital notified"
                time="1 min ago"
              />

              <FeedItem
                title="Emergency ward prepared"
                time="2 mins ago"
              />

              <FeedItem
                title="Driver started route"
                time="4 mins ago"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* INFO CARD */
function InfoCard({ title, value }) {
  return (
    <div className="bg-black/30 border border-white/10 rounded-2xl p-4">
      <p className="text-sm text-gray-400">
        {title}
      </p>

      <h3 className="text-xl font-bold mt-2">
        {value}
      </h3>
    </div>
  );
}

/* HOSPITAL INFO */
function HospitalInfo({ icon, label, value }) {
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

/* FEED ITEM */
function FeedItem({ title, time }) {
  return (
    <div className="flex items-start gap-3 pb-4 border-b border-white/10 last:border-none">

      <div className="w-3 h-3 rounded-full bg-red-500 mt-2 animate-pulse" />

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