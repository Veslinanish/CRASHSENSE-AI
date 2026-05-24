import { useNavigate } from "react-router-dom";

export default function DriverDashboard() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden">
      {/* TOP HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">
              RoadSoS Driver Panel
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              AI Emergency Coordination System
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-green-500/20 border border-green-500/30 px-4 py-2 rounded-2xl flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-medium text-green-300">ONLINE</span>
            </div>

            <button className="relative bg-white/5 border border-white/10 p-3 rounded-2xl hover:bg-white/10 transition">
              🔔
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-bold">
                3
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6">
        {/* LEFT SECTION */}
        <section className="space-y-6">
          {/* MAP */}
          <div className="relative h-[500px] rounded-[30px] overflow-hidden border border-white/10 bg-[#0b1120]">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1974&auto=format&fit=crop"
              alt="map"
              className="absolute inset-0 w-full h-full object-cover opacity-70"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/80" />

            {/* INCIDENT PIN */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 z-20">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-24 h-24 rounded-full bg-red-500/30 animate-ping" />

                <div className="relative w-16 h-16 rounded-full bg-red-500 flex items-center justify-center shadow-[0_0_30px_rgba(255,0,0,0.6)] text-2xl">
                  🚨
                </div>
              </div>
            </div>

            {/* FLOAT BUTTONS */}
            <div className="absolute right-5 top-5 flex flex-col gap-3 z-20">
              {["📍", "🗺️", "📡"].map((item, index) => (
                <button
                  key={index}
                  className="w-14 h-14 rounded-2xl backdrop-blur-xl bg-black/40 border border-white/10 hover:bg-white/10 transition text-xl"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* LIVE ROUTE */}
            <svg
              className="absolute inset-0 w-full h-full z-10"
              viewBox="0 0 1200 600"
              fill="none"
            >
              <path
                d="M200 500 C400 420 500 300 700 250 C900 200 1000 150 1100 70"
                stroke="rgba(239,68,68,0.8)"
                strokeWidth="6"
                strokeDasharray="15 15"
                strokeLinecap="round"
              />
            </svg>

            {/* MAP INFO */}
            <div className="absolute bottom-5 left-5 right-5 z-20 grid grid-cols-2 md:grid-cols-4 gap-3">
              <MapCard title="Distance" value="2.1 km" color="text-red-400" />
              <MapCard title="ETA" value="5 mins" color="text-blue-400" />
              <MapCard
                title="Traffic"
                value="Moderate"
                color="text-yellow-400"
              />
              <MapCard title="Severity" value="Critical" color="text-red-500" />
            </div>
          </div>

          {/* QUICK STATUS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatusCard title="AI Detection" value="ACTIVE" icon="🤖" />

            <div onClick={() => navigate("/emergency-requests")} className="cursor-pointer">
              <StatusCard title="Emergency Requests" value="12" icon="ambul" />
            </div>

            <StatusCard title="Hospital Network" value="8" icon="🏥" />

            <StatusCard title="Safety Status" value="Stable" icon="🛡️" />
          </div>

          {/* INCIDENT CARD */}
          <div className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-xl">
            <div className="p-6 border-b border-white/10">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/15 border border-red-500/20 text-red-400 text-sm">
                    🔥 ACTIVE INCIDENT
                  </div>

                  <h2 className="text-3xl font-bold mt-5">
                    Severe Collision Detected
                  </h2>

                  <p className="text-gray-400 mt-2">Anna Salai, Chennai</p>
                </div>

                <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-3 rounded-2xl font-semibold text-sm h-fit">
                  CRITICAL
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <InfoItem label="Patients" value="2" />
                <InfoItem label="Ambulance" value="Assigned" />
                <InfoItem label="Hospital" value="MMC" />
                <InfoItem label="Police" value="Notified" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                {/* FIXED: Connected Navigation To AI Pathfinder Engine */}
                <button 
                  onClick={() => navigate("/route-optimization")}
                  className="bg-red-500 hover:bg-red-600 transition rounded-2xl py-4 font-semibold shadow-[0_0_25px_rgba(239,68,68,0.4)] text-center"
                >
                  Start Navigation
                </button>

                {/* FIXED: Hooked Up Active Hospital Handoff Endpoint */}
                <button
                  onClick={() => navigate("/hospital-transfer")}
                  className="bg-blue-500/20 border border-blue-500/30 hover:bg-blue-500/30 transition rounded-2xl py-4 font-semibold text-blue-300"
                >
                  Notify Hospital
                </button>

                <button className="bg-yellow-500/20 border border-yellow-500/30 hover:bg-yellow-500/30 transition rounded-2xl py-4 font-semibold text-yellow-300">
                  Request Police
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT SECTION */}
        <aside className="space-y-6">
          {/* DRIVER PROFILE */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/150?img=12"
                alt="driver"
                className="w-16 h-16 rounded-2xl object-cover"
              />

              <div>
                <h3 className="text-xl font-semibold">Driver Arjun</h3>
                <p className="text-gray-400 text-sm mt-1">
                  Ambulance TN-07-RS-2108
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <ProfileStat title="Trips" value="128" />
              <ProfileStat title="Rating" value="4.9" />
            </div>
          </div>

          {/* STATUS UPDATE */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6 backdrop-blur-xl">
            <h3 className="text-xl font-semibold mb-5">Status Updates</h3>

            <div className="space-y-3">
              {[
                "On The Way",
                "Reached Victim",
                "Patient Onboard",
                "Reached Hospital",
              ].map((item, index) => (
                /* FIXED: Clicking any status tracker routes the driver to the dedicated timeline console */
                <button
                  key={index}
                  onClick={() => navigate("/status-update")}
                  className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-red-500 hover:border-red-500 transition font-medium"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-semibold">Quick Actions</h3>
              <span className="text-gray-500">→</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <QuickAction icon="📞" label="Call Hospital" />
              <QuickAction icon="📡" label="Broadcast" />
              <QuickAction icon="🚓" label="Police" />
              <QuickAction icon="📄" label="Generate Report" />
            </div>
          </div>

          {/* LIVE FEED */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6 backdrop-blur-xl">
            <h3 className="text-xl font-semibold mb-5">Live Emergency Feed</h3>

            <div className="space-y-4">
              <FeedItem title="Emergency Confirmed" time="2 mins ago" />
              <FeedItem title="Hospital Accepted Request" time="5 mins ago" />
              <FeedItem title="Police Support Requested" time="8 mins ago" />
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

function StatusCard({ title, value, icon }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-[28px] p-5 backdrop-blur-xl hover:border-red-500/30 transition h-full">
      <div className="text-3xl mb-4">
        {icon === "ambul" ? "🚑" : icon}
      </div>
      <p className="text-sm text-gray-400">{title}</p>
      <h3 className="text-2xl font-bold mt-2">{value}</h3>
    </div>
  );
}

function MapCard({ title, value, color }) {
  return (
    <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
      <p className="text-xs text-gray-400">{title}</p>
      <h3 className={`text-xl font-bold mt-1 ${color}`}>{value}</h3>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
      <p className="text-sm text-gray-400">{label}</p>
      <h3 className="text-lg font-semibold mt-2">{value}</h3>
    </div>
  );
}

function ProfileStat({ title, value }) {
  return (
    <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
      <p className="text-sm text-gray-400">{title}</p>
      <h3 className="text-2xl font-bold mt-2">{value}</h3>
    </div>
  );
}

function QuickAction({ icon, label }) {
  return (
    <button className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-red-500 hover:border-red-500 transition">
      <div className="text-3xl mb-3">{icon}</div>
      <p className="text-sm font-medium">{label}</p>
    </button>
  );
}

function FeedItem({ title, time }) {
  return (
    <div className="flex items-start gap-3 pb-4 border-b border-white/10 last:border-none last:pb-0">
      <div className="w-3 h-3 rounded-full bg-red-500 mt-2 animate-pulse" />
      <div>
        <h4 className="font-medium">{title}</h4>
        <p className="text-sm text-gray-400 mt-1">{time}</p>
      </div>
    </div>
  );
}