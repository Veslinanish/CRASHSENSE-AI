import {
    User,
    Car,
    ShieldCheck,
    Bell,
    MapPinned,
    Activity,
    ChevronRight,
    Phone,
    Settings,
  } from "lucide-react";
  
  import BottomNavbar from "../../components/ui/BottomNavbar";
  
  export default function SettingsPage() {
  
    return (
  
      <div className="min-h-screen bg-[#070B17] text-white pb-32">
  
        {/* HEADER */}
        <div className="px-5 pt-8">
  
          <h1 className="text-4xl font-bold">
            Settings
          </h1>
  
          <p className="text-gray-400 mt-2 text-sm">
            Manage your RoadSoS emergency preferences.
          </p>
  
        </div>
  
        {/* PROFILE CARD */}
        <div className="px-5 mt-8">
  
          <div
            className="
              bg-[#121B33]
              rounded-[32px]
              p-6
              border border-white/5
              shadow-2xl
            "
          >
  
            <div className="flex items-center gap-4">
  
              {/* PROFILE IMAGE */}
              <div
                className="
                  h-20
                  w-20
                  rounded-3xl
                  bg-cyan-500/15
                  flex
                  items-center
                  justify-center
                "
              >
  
                <User
                  size={40}
                  className="text-cyan-400"
                />
  
              </div>
  
              {/* USER INFO */}
              <div>
  
                <h2 className="text-2xl font-bold">
                  Rahul Kumar
                </h2>
  
                <p className="text-gray-400 mt-1">
                  +91 9876543210
                </p>
  
                <p className="text-gray-400 text-sm mt-1">
                  Blood Group : O+
                </p>
  
              </div>
  
            </div>
  
            {/* VEHICLE INFO */}
            <div
              className="
                mt-6
                bg-[#1A2440]
                rounded-3xl
                p-4
                flex
                items-center
                justify-between
              "
            >
  
              <div>
  
                <p className="text-gray-400 text-sm">
                  Registered Vehicle
                </p>
  
                <h3 className="text-xl font-bold mt-1">
                  Hyundai i20
                </h3>
  
                <p className="text-gray-400 text-sm mt-1">
                  TN 22 AB 4587
                </p>
  
              </div>
  
              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-green-500/15
                  flex
                  items-center
                  justify-center
                "
              >
  
                <Car
                  size={28}
                  className="text-green-400"
                />
  
              </div>
  
            </div>
  
          </div>
  
        </div>
  
        {/* SETTINGS OPTIONS */}
        <div className="px-5 mt-8 space-y-4">
  
          {/* GPS */}
          <div
            className="
              bg-[#121B33]
              rounded-3xl
              p-5
              flex
              items-center
              justify-between
            "
          >
  
            <div className="flex items-center gap-4">
  
              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-cyan-500/15
                  flex
                  items-center
                  justify-center
                "
              >
  
                <MapPinned
                  size={26}
                  className="text-cyan-400"
                />
  
              </div>
  
              <div>
  
                <h3 className="text-lg font-semibold">
                  GPS Tracking
                </h3>
  
                <p className="text-gray-400 text-sm">
                  Live location enabled
                </p>
  
              </div>
  
            </div>
  
            <ChevronRight size={22} />
  
          </div>
  
          {/* EMERGENCY */}
          <div
            className="
              bg-[#121B33]
              rounded-3xl
              p-5
              flex
              items-center
              justify-between
            "
          >
  
            <div className="flex items-center gap-4">
  
              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-red-500/15
                  flex
                  items-center
                  justify-center
                "
              >
  
                <ShieldCheck
                  size={26}
                  className="text-red-400"
                />
  
              </div>
  
              <div>
  
                <h3 className="text-lg font-semibold">
                  Emergency Preferences
                </h3>
  
                <p className="text-gray-400 text-sm">
                  SOS & auto alerts
                </p>
  
              </div>
  
            </div>
  
            <ChevronRight size={22} />
  
          </div>
  
          {/* SENSOR */}
          <div
            className="
              bg-[#121B33]
              rounded-3xl
              p-5
              flex
              items-center
              justify-between
            "
          >
  
            <div className="flex items-center gap-4">
  
              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-yellow-500/15
                  flex
                  items-center
                  justify-center
                "
              >
  
                <Activity
                  size={26}
                  className="text-yellow-400"
                />
  
              </div>
  
              <div>
  
                <h3 className="text-lg font-semibold">
                  Sensor Status
                </h3>
  
                <p className="text-gray-400 text-sm">
                  Hardware connected
                </p>
  
              </div>
  
            </div>
  
            <ChevronRight size={22} />
  
          </div>
  
          {/* NOTIFICATIONS */}
          <div
            className="
              bg-[#121B33]
              rounded-3xl
              p-5
              flex
              items-center
              justify-between
            "
          >
  
            <div className="flex items-center gap-4">
  
              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-green-500/15
                  flex
                  items-center
                  justify-center
                "
              >
  
                <Bell
                  size={26}
                  className="text-green-400"
                />
  
              </div>
  
              <div>
  
                <h3 className="text-lg font-semibold">
                  Notifications
                </h3>
  
                <p className="text-gray-400 text-sm">
                  Emergency alerts enabled
                </p>
  
              </div>
  
            </div>
  
            <ChevronRight size={22} />
  
          </div>
  
          {/* CONTACTS */}
          <div
            className="
              bg-[#121B33]
              rounded-3xl
              p-5
              flex
              items-center
              justify-between
            "
          >
  
            <div className="flex items-center gap-4">
  
              <div
                className="
                  h-14
                  w-14
                  rounded-2xl
                  bg-pink-500/15
                  flex
                  items-center
                  justify-center
                "
              >
  
                <Phone
                  size={26}
                  className="text-pink-400"
                />
  
              </div>
  
              <div>
  
                <h3 className="text-lg font-semibold">
                  Emergency Contacts
                </h3>
  
                <p className="text-gray-400 text-sm">
                  Manage trusted contacts
                </p>
  
              </div>
  
            </div>
  
            <ChevronRight size={22} />
  
          </div>
  
        </div>
  
        {/* APP VERSION */}
        <div className="px-5 mt-10">
  
          <div
            className="
              bg-[#121B33]
              rounded-3xl
              p-5
              flex
              items-center
              gap-4
            "
          >
  
            <div
              className="
                h-14
                w-14
                rounded-2xl
                bg-white/5
                flex
                items-center
                justify-center
              "
            >
  
              <Settings
                size={26}
                className="text-gray-300"
              />
  
            </div>
  
            <div>
  
              <h3 className="text-lg font-semibold">
                RoadSoS v1.0
              </h3>
  
              <p className="text-gray-400 text-sm">
                AI Emergency Response System
              </p>
  
            </div>
  
          </div>
  
        </div>
  
        {/* NAVBAR */}
        <BottomNavbar />
  
      </div>
    );
  }