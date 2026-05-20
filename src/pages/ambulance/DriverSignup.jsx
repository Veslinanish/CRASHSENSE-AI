import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  Ambulance,
} from "lucide-react";

export default function DriverSignup() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#081028",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "450px",
          background: "#111827",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Ambulance size={45} color="#ef4444" />
        </div>

        <h1
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          Driver Signup
        </h1>

        <p
          style={{
            color: "#94a3b8",
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          Register ambulance driver account
        </p>

        <InputField
          icon={<User size={18} color="#94a3b8" />}
          placeholder="Driver Name"
        />

        <InputField
          icon={<Mail size={18} color="#94a3b8" />}
          placeholder="Driver Email"
        />

        <InputField
          icon={<Phone size={18} color="#94a3b8" />}
          placeholder="Phone Number"
        />

        <InputField
          icon={<Ambulance size={18} color="#94a3b8" />}
          placeholder="Ambulance Number"
        />

        <InputField
          icon={<Lock size={18} color="#94a3b8" />}
          placeholder="Password"
          type="password"
        />

        <button
          onClick={() => navigate("/driver/dashboard")}
          style={buttonStyle}
        >
          Signup
        </button>

        <p
          style={{
            color: "#94a3b8",
            textAlign: "center",
            marginTop: "25px",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/driver/login"
            style={{
              color: "#ef4444",
              textDecoration: "none",
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

function InputField({ icon, placeholder, type = "text" }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "#1e293b",
          borderRadius: "12px",
          padding: "12px",
        }}
      >
        {icon}

        <input
          type={type}
          placeholder={placeholder}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "white",
            marginLeft: "10px",
          }}
        />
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
};