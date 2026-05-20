import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Building2 } from "lucide-react";

export default function OrganizationLogin() {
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
          maxWidth: "420px",
          background: "#111827",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Building2 size={45} color="#22c55e" />
        </div>

        <h1
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          Organization Login
        </h1>

        <p
          style={{
            color: "#94a3b8",
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          Access CRASH SENSE control center
        </p>

        <InputField
          icon={<Mail size={18} color="#94a3b8" />}
          placeholder="Organization Email"
        />

        <InputField
          icon={<Lock size={18} color="#94a3b8" />}
          placeholder="Password"
          type="password"
        />

        <button
          onClick={() => navigate("/organization/dashboard")}
          style={buttonStyle}
        >
          Login
        </button>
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
  background: "#22c55e",
  color: "white",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
};