import {
  House,
  Map,
  Hospital,
  Phone,
 Settings,
} from "lucide-react";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

export default function BottomNavbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      label: "Home",
      icon: House,
      path: "/user/dashboard",
    },
    {
      label: "Map",
      icon: Map,
      path: "/user/map",
    },
    {
      label: "Services",
      icon: Hospital,
      path: "/user/services",
    },
    {
      label: "Contacts",
      icon: Phone,
      path: "/user/contacts",
    },
    {
      label: "Settings",
      icon: Settings,
      path: "/user/settings",
    },
  ];

  return (

    <div
      className="
        fixed
        bottom-5
        left-1/2
        -translate-x-1/2
        w-[92%]
        max-w-md
        bg-[#07122B]
        border border-white/10
        rounded-3xl
        px-5
        py-4
        flex
        justify-between
        items-center
        shadow-2xl
        z-50
        backdrop-blur-xl
      "
    >

      {navItems.map((item, index) => {

        const Icon = item.icon;

        const active =
          location.pathname === item.path;

        return (

          <button
            key={index}
            onClick={() => navigate(item.path)}
            className="
              flex
              flex-col
              items-center
              transition-all
              duration-200
            "
          >

            <div
              className={`
                flex
                items-center
                justify-center
                h-11
                w-11
                rounded-2xl
                transition-all
                duration-200

                ${
                  active
                    ? "bg-cyan-500/15 text-cyan-400"
                    : "text-gray-400"
                }
              `}
            >

              <Icon size={22} />

            </div>

            <span
              className={`
                text-xs
                mt-1

                ${
                  active
                    ? "text-cyan-400"
                    : "text-gray-400"
                }
              `}
            >

              {item.label}

            </span>

          </button>

        );
      })}

    </div>
  );
}