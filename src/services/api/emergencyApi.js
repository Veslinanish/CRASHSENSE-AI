const ML_API_BASE = "http://localhost:8000";

export const analyzeCrashSeverity = async (sensorPayload) => {
  try {
    const response = await fetch(`${ML_API_BASE}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sensorPayload)
    });
    return await response.json();
  } catch (error) {
    console.error("ML Server Error:", error);
    return { severity: "UNKNOWN", confidence: 0 };
  }
};