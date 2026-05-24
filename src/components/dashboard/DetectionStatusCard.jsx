export default function DetectionStatusCard() {
    return (
      <div
        className="
          bg-[#07122B]
          border border-white/10
          rounded-3xl
          p-5
        "
      >
        <div className="flex items-center gap-4">
  
          {/* Status Icon */}
          <div
            className="
              h-14
              w-14
              rounded-2xl
              bg-green-500/20
              flex
              items-center
              justify-center
            "
          >
            <div className="h-5 w-5 rounded-full bg-green-400"></div>
          </div>
  
          {/* Status Text */}
          <div>
            <h3 className="text-xl font-semibold text-white">
              AI Accident Detection
            </h3>
  
            <p className="text-gray-400 text-sm mt-1">
              Monitoring Active
            </p>
  
            <div
              className="
                mt-3
                inline-flex
                items-center
                gap-2
                bg-green-500/10
                text-green-400
                px-3
                py-1
                rounded-full
                text-sm
              "
            >
              <div className="h-2 w-2 rounded-full bg-green-400"></div>
  
              All Normal
            </div>
          </div>
  
        </div>
      </div>
    );
  }