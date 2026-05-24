import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
  } from "react-leaflet";
  
  import "leaflet/dist/leaflet.css";
  
  import L from "leaflet";
  
  import {
    MapPinned,
    Hospital,
    Navigation,
    LocateFixed,
  } from "lucide-react";
  
  import BottomNavbar from "../../components/ui/BottomNavbar";
  
  /* FIX LEAFLET DEFAULT ICON */
  delete L.Icon.Default.prototype._getIconUrl;
  
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  
    iconUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  
    shadowUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  });
  
  export default function MapPage() {
  
    /* CHENNAI LOCATION */
    const position = [13.0827, 80.2707];
  
    return (
  
      <div className="min-h-screen bg-[#070B17] text-white pb-32">
  
        {/* HEADER */}
        <div className="px-5 pt-8">
  
          <h1 className="text-4xl font-bold">
            Live Map
          </h1>
  
          <p className="text-gray-400 mt-2 text-sm">
            Real-time emergency monitoring and nearby hospitals.
          </p>
  
        </div>
  
        {/* LOCATION STATUS */}
        <div className="px-5 mt-6">
  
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
  
                <LocateFixed
                  size={28}
                  className="text-green-400"
                />
  
              </div>
  
              <div>
  
                <h3 className="text-xl font-bold">
                  Live Tracking Active
                </h3>
  
                <p className="text-gray-400 text-sm mt-1">
                  Chennai, Tamil Nadu
                </p>
  
              </div>
  
            </div>
  
            <div
              className="
                h-3
                w-3
                rounded-full
                bg-green-400
                animate-pulse
              "
            />
  
          </div>
  
        </div>
  
        {/* MAP */}
        <div className="px-5 mt-6">
  
          <div
            className="
              overflow-hidden
              rounded-[32px]
              border border-white/10
              shadow-2xl
            "
          >
  
            <MapContainer
              center={position}
              zoom={13}
              scrollWheelZoom={true}
              className="h-[420px] w-full z-0"
            >
  
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
  
              {/* USER LOCATION */}
              <Marker position={position}>
  
                <Popup>
                  Your Live Location
                </Popup>
  
              </Marker>
  
              {/* HOSPITAL */}
              <Marker position={[13.0674, 80.2376]}>
  
                <Popup>
                  Apollo Hospital
                </Popup>
  
              </Marker>
  
            </MapContainer>
  
          </div>
  
        </div>
  
        {/* QUICK ACTIONS */}
        <div className="px-5 mt-6">
  
          <div className="grid grid-cols-2 gap-4">
  
            {/* HOSPITAL */}
            <div
              className="
                bg-[#121B33]
                rounded-3xl
                p-5
              "
            >
  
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
  
                <Hospital
                  size={28}
                  className="text-red-400"
                />
  
              </div>
  
              <h3 className="text-xl font-bold mt-5">
                Nearby Hospital
              </h3>
  
              <p className="text-gray-400 text-sm mt-2">
                Apollo Hospital
              </p>
  
            </div>
  
            {/* NAVIGATION */}
            <div
              className="
                bg-[#121B33]
                rounded-3xl
                p-5
              "
            >
  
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
  
                <Navigation
                  size={28}
                  className="text-cyan-400"
                />
  
              </div>
  
              <h3 className="text-xl font-bold mt-5">
                Navigation
              </h3>
  
              <p className="text-gray-400 text-sm mt-2">
                Route optimization active
              </p>
  
            </div>
  
          </div>
  
        </div>
  
        {/* LIVE STATUS */}
        <div className="px-5 mt-6">
  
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
                bg-yellow-500/15
                flex
                items-center
                justify-center
              "
            >
  
              <MapPinned
                size={28}
                className="text-yellow-400"
              />
  
            </div>
  
            <div>
  
              <h3 className="text-xl font-bold">
                GPS Connected
              </h3>
  
              <p className="text-gray-400 text-sm mt-1">
                OpenStreetMap live tracking enabled.
              </p>
  
            </div>
  
          </div>
  
        </div>
  
        {/* NAVBAR */}
        <BottomNavbar />
  
      </div>
    );
  }