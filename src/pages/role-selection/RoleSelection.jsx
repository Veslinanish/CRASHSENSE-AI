import { useNavigate } from "react-router-dom";
import { User, Ambulance, Building2 } from "lucide-react";

export default function RoleSelection() {
  const navigate = useNavigate();

  const roles = [
    {
      title: "User",
      icon: <User size={28} />,
      color: "from-blue-500 to-blue-700",
      path: "/user/login",
      desc: "Request emergency help and track ambulance support.",
    },

    {
      title: "Ambulance Driver",
      icon: <Ambulance size={28} />,
      color: "from-red-500 to-red-700",
      path: "/driver/login",
      desc: "Receive emergency alerts and navigate rescue routes.",
    },

    {
      title: "Organization",
      icon: <Building2 size={28} />,
      color: "from-green-500 to-green-700",
      path: "/organization/login",
      desc: "Monitor emergencies and coordinate response services.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020B2D] flex flex-col items-center justify-center px-6 py-10 relative overflow-hidden">

      {/* BACKGROUND BLUR */}
      <div className="absolute top-[-100px] left-[-100px] w-[250px] h-[250px] bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[250px] h-[250px] bg-cyan-500/10 rounded-full blur-3xl"></div>

      {/* LOGO */}
      <div className="mb-10 text-center z-10">
        <h1 className="text-white text-4xl sm:text-5xl font-extrabold tracking-wide">
          CRASH{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            SENSE
          </span>
        </h1>

        <p className="text-gray-400 mt-3 text-sm sm:text-base">
          AI Emergency Response System
        </p>
      </div>

{/* ROLE CARDS */}
<div className="w-full max-w-sm sm:max-w-md space-y-5 z-10">
  {roles.map((role, index) => (
    <div
      key={index}
      onClick={() => navigate(role.path)}
      className="
        bg-white/5
        backdrop-blur-lg
        border border-white/10
        rounded-[28px]
        p-5 sm:p-6
        cursor-pointer
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:border-blue-400/40
        hover:bg-white/10
        shadow-xl
      "
    >
      {/* ICON */}
      <div
        className={`
          w-14 h-14 sm:w-16 sm:h-16
          rounded-2xl
          bg-gradient-to-br ${role.color}
          flex items-center justify-center
          text-white
          shadow-lg
        `}
      >
        {role.icon}
      </div>

      {/* TITLE */}
      <h2 className="text-white text-2xl sm:text-3xl font-bold mt-5">
        {role.title}
      </h2>

      {/* DESCRIPTION */}
      <p className="text-gray-400 text-sm sm:text-base leading-6 mt-3">
        {role.desc}
      </p>
    </div>
  ))}
</div>
      {/* FOOTER */}
      <p className="text-gray-500 text-xs mt-10 z-10">
        Powered by AI-based Emergency Coordination
      </p>
    </div>
  );
}