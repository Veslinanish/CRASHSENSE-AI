import {
  Car,
  Route,
  TriangleAlert,
  Phone,
  MapPinned,
  Activity,
  Waves,
  Compass,
  ShieldCheck,
} from "lucide-react";

import BottomNavbar from "../../components/ui/BottomNavbar";

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-[#070B17] text-white pb-28">

      {/* HEADER */}
      <div className="px-5 pt-8">

        <h1 className="text-4xl font-bold">
          Hi, VESLIN 👋
        </h1>

        <p className="text-gray-400 mt-3 leading-relaxed text-sm">
          RoadSoS continuously monitors your vehicle
          and detects accidents in real-time for faster emergency response.
        </p>

      </div>

      {/* VEHICLE + STATS CARD */}
      <div className="px-5 mt-6">

        <div
          className="
            bg-[#121B33]
            rounded-[30px]
            p-5
            border border-white/5
            shadow-xl
          "
        >

          {/* VEHICLE */}
          <div className="flex items-center gap-4">

            <div
              className="
                h-16
                w-16
                rounded-2xl
                bg-cyan-500/15
                flex
                items-center
                justify-center
              "
            >
              <Car
                size={32}
                className="text-cyan-400"
              />
            </div>

            <div>

              <p className="text-gray-400 text-sm">
                Registered Vehicle
              </p>

              <h2 className="text-2xl font-bold mt-1">
                Hyundai i20
              </h2>

              <p className="text-gray-500 text-sm">
                TN 22 AB 4587
              </p>

            </div>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-4 mt-6">

            {/* KM TRACKED */}
            <div
              className="
                bg-[#1A223D]
                rounded-2xl
                p-4
              "
            >

              <div className="flex items-center gap-2">

                <Route
                  size={18}
                  className="text-cyan-400"
                />

                <p className="text-gray-400 text-sm">
                  KM Tracked
                </p>

              </div>

              <h2 className="text-2xl font-bold mt-3">
                14,220
              </h2>

            </div>

            {/* ACCIDENTS */}
            <div
              className="
                bg-[#1A223D]
                rounded-2xl
                p-4
              "
            >

              <div className="flex items-center gap-2">

                <TriangleAlert
                  size={18}
                  className="text-red-400"
                />

                <p className="text-gray-400 text-sm">
                  Accidents
                </p>

              </div>

              <h2 className="text-2xl font-bold mt-3 text-red-400">
                02
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* EMERGENCY CONTACT */}
      <div className="px-5 mt-5">

        <div
          className="
            bg-[#121B33]
            rounded-[30px]
            p-5
            border border-white/5
            shadow-xl
            flex
            items-center
            justify-between
          "
        >

          {/* LEFT */}
          <div>

            <p className="text-red-400 text-sm">
              Emergency Contact
            </p>

            <h2 className="text-2xl font-bold mt-2">
              Father
            </h2>

            <p className="text-gray-400 mt-1">
              +91 93801 16927
            </p>

          </div>

          {/* CALL BUTTON */}
          <button
            className="
              h-16
              w-16
              rounded-2xl
              bg-red-500
              flex
              items-center
              justify-center
              shadow-[0_0_20px_rgba(255,0,0,0.35)]
              active:scale-95
              transition-all
            "
          >

            <Phone
              size={28}
              className="text-white"
            />

          </button>

        </div>

      </div>

      {/* MAP */}
      <div className="px-5 mt-5">

        <div
          className="
            bg-[#121B33]
            rounded-[30px]
            overflow-hidden
            border border-white/5
            shadow-xl
          "
        >

          {/* MAP HEADER */}
          <div className="flex items-center justify-between px-5 py-4">

            <div className="flex items-center gap-3">

              <div
                className="
                  h-11
                  w-11
                  rounded-xl
                  bg-green-500/15
                  flex
                  items-center
                  justify-center
                "
              >

                <MapPinned
                  size={22}
                  className="text-green-400"
                />

              </div>

              <div>

                <h2 className="font-semibold">
                  Live Location
                </h2>

                <p className="text-xs text-green-400">
                  GPS Active
                </p>

              </div>

            </div>

            <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse"></div>

          </div>

          {/* MAP AREA */}
          <div
            className="
              h-52
              w-full
              bg-[#0E162B]
              flex
              items-center
              justify-center
              text-gray-500
            "
          >

            MAP INTEGRATION

          </div>

        </div>

      </div>

      {/* SENSOR STATUS */}
      <div className="px-5 mt-5">

        <div
          className="
            bg-[#121B33]
            rounded-[30px]
            p-5
            border border-white/5
            shadow-xl
          "
        >

          <div className="flex items-center gap-3 mb-5">

            <ShieldCheck
              size={22}
              className="text-cyan-400"
            />

            <h2 className="text-xl font-semibold">
              Sensor Conditions
            </h2>

          </div>

          {/* SENSOR GRID */}
          <div className="grid grid-cols-2 gap-4">

            {/* ACCELEROMETER */}
            <div
              className="
                bg-[#1A223D]
                rounded-2xl
                p-4
              "
            >

              <Activity
                size={24}
                className="text-green-400"
              />

              <p className="mt-3 text-sm text-gray-400">
                Accelerometer
              </p>

              <h2 className="mt-1 font-semibold text-green-400">
                Active
              </h2>

            </div>

            {/* GYROSCOPE */}
            <div
              className="
                bg-[#1A223D]
                rounded-2xl
                p-4
              "
            >

              <Compass
                size={24}
                className="text-cyan-400"
              />

              <p className="mt-3 text-sm text-gray-400">
                Gyroscope
              </p>

              <h2 className="mt-1 font-semibold text-cyan-400">
                Stable
              </h2>

            </div>

            {/* VIBRATION */}
            <div
              className="
                bg-[#1A223D]
                rounded-2xl
                p-4
              "
            >

              <Waves
                size={24}
                className="text-yellow-400"
              />

              <p className="mt-3 text-sm text-gray-400">
                Vibration
              </p>

              <h2 className="mt-1 font-semibold text-yellow-400">
                Normal
              </h2>

            </div>

            {/* GPS */}
            <div
              className="
                bg-[#1A223D]
                rounded-2xl
                p-4
              "
            >

              <MapPinned
                size={24}
                className="text-green-400"
              />

              <p className="mt-3 text-sm text-gray-400">
                GPS
              </p>

              <h2 className="mt-1 font-semibold text-green-400">
                Connected
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* NAVBAR */}
      <BottomNavbar />

    </div>
  );
}