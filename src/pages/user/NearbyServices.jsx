import {
    Hospital,
    Shield,
    Phone,
    MapPin,
    Navigation,
  } from "lucide-react";
  
  import BottomNavbar from "../../components/ui/BottomNavbar";
  
  export default function NearbyServices() {
  
    return (
  
      <div className="min-h-screen bg-[#070B17] text-white pb-32">
  
        {/* HEADER */}
        <div className="px-5 pt-8">
  
          <h1 className="text-4xl font-bold">
            Services
          </h1>
  
          <p className="text-gray-400 mt-2 text-sm">
            Nearby emergency support and helpline services.
          </p>
  
        </div>
  
        {/* HOSPITALS */}
        <div className="px-5 mt-8">
  
          <div className="flex items-center gap-3 mb-5">
  
            <Hospital
              size={24}
              className="text-red-400"
            />
  
            <h2 className="text-2xl font-semibold">
              Nearby Hospitals
            </h2>
  
          </div>
  
          <div className="space-y-4">
  
            <div className="bg-[#121B33] rounded-3xl p-5">
  
              <div className="flex items-center justify-between">
  
                <div>
  
                  <h3 className="text-xl font-bold">
                    Apollo Hospital
                  </h3>
  
                  <div className="flex items-center gap-2 mt-2">
  
                    <MapPin size={16} />
  
                    <p className="text-gray-400 text-sm">
                      2.4 km away
                    </p>
  
                  </div>
  
                </div>
  
                <button
                  className="
                    h-14
                    w-14
                    rounded-2xl
                    bg-red-500
                    flex
                    items-center
                    justify-center
                  "
                >
  
                  <Navigation size={22} />
  
                </button>
  
              </div>
  
            </div>
  
          </div>
  
        </div>
  
        {/* POLICE */}
        <div className="px-5 mt-8">
  
          <div className="flex items-center gap-3 mb-5">
  
            <Shield
              size={24}
              className="text-cyan-400"
            />
  
            <h2 className="text-2xl font-semibold">
              Police Stations
            </h2>
  
          </div>
  
          <div className="space-y-4">
  
            <div className="bg-[#121B33] rounded-3xl p-5">
  
              <div className="flex items-center justify-between">
  
                <div>
  
                  <h3 className="text-xl font-bold">
                    Guindy Police Station
                  </h3>
  
                  <div className="flex items-center gap-2 mt-2">
  
                    <MapPin size={16} />
  
                    <p className="text-gray-400 text-sm">
                      1.8 km away
                    </p>
  
                  </div>
  
                </div>
  
                <button
                  className="
                    h-14
                    w-14
                    rounded-2xl
                    bg-cyan-500
                    flex
                    items-center
                    justify-center
                  "
                >
  
                  <Navigation size={22} />
  
                </button>
  
              </div>
  
            </div>
  
          </div>
  
        </div>
  
        {/* EMERGENCY NUMBERS */}
        <div className="px-5 mt-8">
  
          <div className="flex items-center gap-3 mb-5">
  
            <Phone
              size={24}
              className="text-green-400"
            />
  
            <h2 className="text-2xl font-semibold">
              Emergency Numbers
            </h2>
  
          </div>
  
          <div className="grid grid-cols-2 gap-4">
  
            <div className="bg-[#121B33] rounded-3xl p-5 text-center">
  
              <h1 className="text-4xl font-bold text-red-400">
                108
              </h1>
  
              <p className="text-gray-400 mt-2">
                Ambulance
              </p>
  
            </div>
  
            <div className="bg-[#121B33] rounded-3xl p-5 text-center">
  
              <h1 className="text-4xl font-bold text-cyan-400">
                100
              </h1>
  
              <p className="text-gray-400 mt-2">
                Police
              </p>
  
            </div>
  
            <div className="bg-[#121B33] rounded-3xl p-5 text-center">
  
              <h1 className="text-4xl font-bold text-yellow-400">
                101
              </h1>
  
              <p className="text-gray-400 mt-2">
                Fire Service
              </p>
  
            </div>
  
            <div className="bg-[#121B33] rounded-3xl p-5 text-center">
  
              <h1 className="text-4xl font-bold text-green-400">
                112
              </h1>
  
              <p className="text-gray-400 mt-2">
                Emergency
              </p>
  
            </div>
  
          </div>
  
        </div>
  
        {/* NAVBAR */}
        <BottomNavbar />
  
      </div>
    );
  }