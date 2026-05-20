export default function DriverDashboard() {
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
          <h1 style={{ margin: 0 }}>🚑 Driver Dashboard</h1>
          <p style={{ marginTop: "6px", color: "#cbd5e1" }}>
            AI Emergency Response System
          </p>
        </div>
  
        {/* Emergency Alert Card */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            marginBottom: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ color: "#dc2626" }}>🚨 Active Emergency</h2>
  
          <p>
            <strong>Patient:</strong> Anish Kumar
          </p>
  
          <p>
            <strong>Location:</strong> Anna Nagar, Chennai
          </p>
  
          <p>
            <strong>Severity:</strong> Critical
          </p>
  
          <p>
            <strong>Distance:</strong> 2.4 km away
          </p>
  
          <button
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "12px 18px",
              borderRadius: "10px",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Accept Emergency
          </button>
        </div>
  
        {/* Route Optimization */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            marginBottom: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2>🗺 AI Route Optimization</h2>
  
          <p>Fastest emergency route generated using AI traffic analysis.</p>
  
          <div
            style={{
              background: "#dbeafe",
              height: "180px",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#1e3a8a",
              fontWeight: "bold",
              marginTop: "12px",
            }}
          >
            Live Route Map Placeholder
          </div>
        </div>
  
        {/* Hospital & Emergency Sharing */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            marginBottom: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2>🏥 Share Emergency Details</h2>
  
          <p>Send patient details and ETA to emergency services.</p>
  
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "15px",
            }}
          >
            <button
              style={{
                background: "#16a34a",
                color: "white",
                border: "none",
                padding: "10px 14px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Send to Hospital
            </button>
  
            <button
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "10px 14px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Notify Police
            </button>
  
            <button
              style={{
                background: "#ea580c",
                color: "white",
                border: "none",
                padding: "10px 14px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Request Towing
            </button>
          </div>
        </div>
  
        {/* Status */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2>📡 Driver Status</h2>
  
          <p>
            <strong>Status:</strong> Online
          </p>
  
          <p>
            <strong>Ambulance ID:</strong> TN-EMS-204
          </p>
  
          <p>
            <strong>Current ETA:</strong> 6 mins
          </p>
        </div>
      </div>
    );
  }