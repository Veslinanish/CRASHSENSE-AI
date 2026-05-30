import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Phone, Lock, Ambulance, Eye, EyeOff } from "lucide-react"; 
import { registerDriver, loginDriverWithGoogle } from "../../services/firebase/auth";

export default function DriverSignup() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [ambulanceNo, setAmbulanceNo] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); 
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailSignup = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email || !password || !userName || !phoneNo || !ambulanceNo) {
      setErrorMessage("All registration parameters must be populated.");
      return;
    }

    try {
      setLoading(true);
      await registerDriver(email, password, userName, phoneNo, ambulanceNo);
      navigate("/driver/dashboard");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setErrorMessage("");
    try {
      setLoading(true);
      await loginDriverWithGoogle();
      navigate("/driver/dashboard");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "#081028",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "16px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "450px",
          background: "#111827",
          padding: "clamp(20px, 5vw, 40px)",
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Ambulance size={45} color="#ef4444" />
        </div>

        <h1 style={{ color: "white", textAlign: "center", marginBottom: "10px", fontSize: "28px" }}>
          Driver Signup
        </h1>

        <p style={{ color: "#94a3b8", textAlign: "center", marginBottom: "30px", fontSize: "15px" }}>
          Register official ambulance driver account
        </p>

        {errorMessage && (
          <div
            style={{
              background: "rgba(239, 68, 68, 0.15)",
              border: "1px solid #ef4444",
              color: "#fca5a5",
              padding: "12px",
              borderRadius: "10px",
              fontSize: "14px",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {errorMessage}
          </div>
        )}

        <InputField
          icon={<User size={18} color="#94a3b8" />}
          placeholder="Driver Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <InputField
          icon={<Mail size={18} color="#94a3b8" />}
          placeholder="Driver Email (@ambulance.ac.in)"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          icon={<Phone size={18} color="#94a3b8" />}
          placeholder="Phone Number"
          type="tel"
          value={phoneNo}
          onChange={(e) => setPhoneNo(e.target.value)}
        />

        <InputField
          icon={<Ambulance size={18} color="#94a3b8" />}
          placeholder="Ambulance Number"
          value={ambulanceNo}
          onChange={(e) => setAmbulanceNo(e.target.value)}
        />

        <InputField
          icon={<Lock size={18} color="#94a3b8" />}
          placeholder="Password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0 4px",
                display: "flex",
                alignItems: "center"
              }}
            >
              {showPassword ? <EyeOff size={18} color="#94a3b8" /> : <Eye size={18} color="#94a3b8" />}
            </button>
          }
        />

        <button
          onClick={handleEmailSignup}
          disabled={loading}
          style={{ ...buttonStyle, opacity: loading ? 0.6 : 1 }}
        >
          {loading ? "Authorizing Identity Sync..." : "Signup"}
        </button>

        <div style={{ display: "flex", alignItems: "center", margin: "20px 0", color: "#374151" }}>
          <div style={{ flex: 1, height: "1px", background: "#374151" }} />
          <span style={{ padding: "0 10px", fontSize: "14px", color: "#6b7280" }}>OR</span>
          <div style={{ flex: 1, height: "1px", background: "#374151" }} />
        </div>

        <button
          onClick={handleGoogleSignup}
          disabled={loading}
          style={googleButtonStyle}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#2d3748")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#1f2937")}
        >
          <svg style={{ marginRight: "10px", flexShrink: 0 }} width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Sign up with Google
        </button>

        <p style={{ color: "#94a3b8", textAlign: "center", marginTop: "25px" }}>
          Already have an account?{" "}
          <Link to="/driver/login" style={{ color: "#ef4444", textDecoration: "none" }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

function InputField({ icon, placeholder, type = "text", value, onChange, rightIcon }) {
  return (
    <div style={{ marginBottom: "18px", width: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "#1e293b",
          borderRadius: "12px",
          padding: "12px",
          boxSizing: "border-box",
        }}
      >
        {icon}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "white",
            marginLeft: "10px",
            marginRight: rightIcon ? "10px" : "0px",
            minWidth: "0",
          }}
        />
        {rightIcon && rightIcon}
      </div>
    </div>
  );
}

const buttonStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "#ef4444",
  color: "white",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "background 0.2s ease",
};

const googleButtonStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #374151",
  background: "#1f2937",
  color: "white",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "background 0.2s ease",
};