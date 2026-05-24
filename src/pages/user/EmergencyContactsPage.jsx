import {
  Phone,
  User,
  ShieldAlert,
  Plus,
} from "lucide-react";

import BottomNavbar from "../../components/ui/BottomNavbar";

export default function EmergencyContactsPage() {

  return (

    <div className="min-h-screen bg-[#070B17] text-white pb-32">

      {/* HEADER */}
      <div className="px-5 pt-8">

        <h1 className="text-4xl font-bold">
          Emergency Contacts
        </h1>

        <p className="text-gray-400 mt-2 text-sm leading-relaxed">
          Quickly contact trusted people during emergencies.
        </p>

      </div>

      {/* PRIMARY CONTACT */}
      <div className="px-5 mt-8">

        <div
          className="
            bg-gradient-to-br
            from-red-500
            to-red-700
            rounded-[32px]
            p-6
            shadow-[0_0_30px_rgba(255,0,0,0.25)]
          "
        >

          <div className="flex items-center justify-between">

            {/* LEFT */}
            <div>

              <p className="text-red-100 text-sm">
                Primary Emergency Contact
              </p>

              <h2 className="text-3xl font-bold mt-3">
                Father
              </h2>

              <p className="text-red-100 mt-2">
                +91 93801 16927
              </p>

            </div>

            {/* ICON */}
            <div
              className="
                h-20
                w-20
                rounded-3xl
                bg-white/20
                flex
                items-center
                justify-center
              "
            >

              <ShieldAlert
                size={36}
                className="text-white"
              />

            </div>

          </div>

          {/* CALL BUTTON */}
          <button
            className="
              mt-6
              w-full
              bg-white
              text-red-600
              py-4
              rounded-2xl
              text-lg
              font-bold
              flex
              items-center
              justify-center
              gap-3
            "
          >

            <Phone size={22} />

            Call Now

          </button>

        </div>

      </div>

      {/* SAVED CONTACTS */}
      <div className="px-5 mt-8">

        <div className="flex items-center justify-between mb-5">

          <h2 className="text-2xl font-semibold">
            Saved Contacts
          </h2>

          <button
            className="
              h-12
              w-12
              rounded-2xl
              bg-cyan-500
              flex
              items-center
              justify-center
            "
          >

            <Plus
              size={24}
              className="text-black"
            />

          </button>

        </div>

        {/* CONTACTS */}
        <div className="space-y-4">

          {/* MOTHER */}
          <div
            className="
              bg-[#121B33]
              rounded-[28px]
              p-5
              border border-white/5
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

                <User
                  size={28}
                  className="text-pink-400"
                />

              </div>

              <div>

                <h3 className="text-xl font-bold">
                  Mother
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  +91 93453 96081
                </p>

              </div>

            </div>

            {/* CALL */}
            <button
              className="
                h-14
                w-14
                rounded-2xl
                bg-green-500
                flex
                items-center
                justify-center
              "
            >

              <Phone
                size={24}
                className="text-white"
              />

            </button>

          </div>

          {/* FRIEND */}
          <div
            className="
              bg-[#121B33]
              rounded-[28px]
              p-5
              border border-white/5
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

                <User
                  size={28}
                  className="text-cyan-400"
                />

              </div>

              <div>

                <h3 className="text-xl font-bold">
                  Friend
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  +91 63820 37107
                </p>

              </div>

            </div>

            {/* CALL */}
            <button
              className="
                h-14
                w-14
                rounded-2xl
                bg-green-500
                flex
                items-center
                justify-center
              "
            >

              <Phone
                size={24}
                className="text-white"
              />

            </button>

          </div>

        </div>

      </div>

      {/* NAVBAR */}
      <BottomNavbar />

    </div>
  );
}