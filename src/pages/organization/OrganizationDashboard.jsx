export default function OrganizationDashboard() {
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
          <h1 style={{ margin: 0 }}>🏢 Organization Dashboard</h1>
          <p style={{ marginTop: "6px", color: "#cbd5e1" }}>
            CRASH SENSE Control Center
          </p>
        </div>
  
        {/* Live Emergency Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "15px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <h3>🚨 Active Cases</h3>
            <h1>12</h1>
          </div>
  
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <h3>🚑 Ambulances</h3>
            <h1>8</h1>
          </div>
  
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <h3>🏥 Hospitals</h3>
            <h1>5</h1>
          </div>
        </div>
  
        {/* Emergency Requests */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            marginBottom: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2>📋 Emergency Requests</h2>
  
          <div
            style={{
              marginTop: "15px",
              padding: "15px",
              borderRadius: "10px",
              background: "#eff6ff",
            }}
          >
            <p>
              <strong>User:</strong> Anish Kumar
            </p>
  
            <p>
              <strong>Location:</strong> Chennai
            </p>
  
            <p>
              <strong>Status:</strong> Ambulance Assigned
            </p>
          </div>
        </div>
  
        {/* Coordination Actions */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            marginBottom: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2>⚡ Coordination Actions</h2>
  
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginTop: "15px",
            }}
          >
            <button
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "12px 16px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Notify Police
            </button>
  
            <button
              style={{
                background: "#16a34a",
                color: "white",
                border: "none",
                padding: "12px 16px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Alert Hospital
            </button>
  
            <button
              style={{
                background: "#ea580c",
                color: "white",
                border: "none",
                padding: "12px 16px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Call Towing
            </button>
          </div>
        </div>
  
        {/* System Status */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2>📡 System Status</h2>
  
          <p>
            <strong>AI Monitoring:</strong> Active
          </p>
  
          <p>
            <strong>Emergency Network:</strong> Online
          </p>
  
          <p>
            <strong>Server Status:</strong> Stable
          </p>
        </div>
      </div>
    );
  }