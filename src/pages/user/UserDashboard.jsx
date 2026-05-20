export default function UserDashboard() {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#f4f7fb",
          padding: "20px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "#0f172a",
            color: "white",
            padding: "18px",
            borderRadius: "14px",
            marginBottom: "20px",
          }}
        >
          <h1 style={{ margin: 0 }}>👤 User Dashboard</h1>
          <p style={{ marginTop: "6px", color: "#cbd5e1" }}>
            CRASH SENSE - Emergency Support
          </p>
        </div>
  
        {/* Emergency Alert */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            marginBottom: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ color: "#dc2626" }}>🚨 Emergency Alert</h2>
  
          <p>
            Sudden crash detected from your mobile sensors.
          </p>
  
          <p>
            Please confirm if you need emergency assistance.
          </p>
  
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "15px",
            }}
          >
            <button
              style={{
                background: "#dc2626",
                color: "white",
                border: "none",
                padding: "12px 18px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Need Help
            </button>
  
            <button
              style={{
                background: "#16a34a",
                color: "white",
                border: "none",
                padding: "12px 18px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              I’m Safe
            </button>
          </div>
        </div>
  
        {/* Ambulance Tracking */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            marginBottom: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2>🚑 Ambulance Status</h2>
  
          <p>
            <strong>Status:</strong> Ambulance Assigned
          </p>
  
          <p>
            <strong>ETA:</strong> 6 Minutes
          </p>
  
          <p>
            <strong>Driver:</strong> Arjun Kumar
          </p>
        </div>
  
        {/* Emergency Contacts */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2>📞 Emergency Contacts</h2>
  
          <p>
            <strong>Police:</strong> 100
          </p>
  
          <p>
            <strong>Ambulance:</strong> 108
          </p>
  
          <p>
            <strong>Emergency Contact:</strong> +91 9876543210
          </p>
        </div>
      </div>
    );
  }