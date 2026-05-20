import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import splashVideo from "../../assets/videos/crashsense.mp4";

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/roles");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen w-full bg-black flex items-center justify-center">
       

  <video
    autoPlay
    muted
    playsInline
    className="w-[50%] sm:w-[30%] object-contain"
  >
    <source src={splashVideo} type="video/mp4" />
  </video>

</div>
  );
}