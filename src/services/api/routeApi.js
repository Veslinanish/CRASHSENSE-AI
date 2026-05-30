import axios from "axios";
import { db } from "../firebase/config";
import { doc, updateDoc } from "firebase/firestore";

// ✅ EXACT FIRESTORE PATH MATCHING
const EMERGENCY_COLLECTION = "emergency_setup";

const ORS_API_KEY = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6ImJmNGM3ZDkzYTY3NDQ3NGQ4NWI1NDI3MmY2NDZlOWJkIiwiaCI6Im11cm11cjY0In0="; 

const orsClient = axios.create({
  baseURL: "https://api.openrouteservice.org/v2/directions",
  headers: {
    Authorization: ORS_API_KEY,
    "Content-Type": "application/json",
  },
});

/**
 * 🚦 Generates traffic conditions matching your handwritten requirements
 */
const getRandomTrafficMultiplier = () => {
  const conditions = ["LIGHT", "MODERATE", "HEAVY", "JAMMED"];
  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];

  switch (randomCondition) {
    case "LIGHT": return { factor: 1.0, status: "Light Traffic" };
    case "MODERATE": return { factor: 1.25, status: "Moderate Traffic" };
    case "HEAVY": return { factor: 1.6, status: "Heavy Traffic" };
    case "JAMMED": return { factor: 2.1, status: "Severe Congestion" };
    default: return { factor: 1.0, status: "Normal" };
  }
};

/**
 * 🗺️ Fetches Optimized AI Route Coordinates & Writes Live Updates straight to Firestore
 * @param {string} emergencyId - Document ID in emergency_setup
 * @param {Array} startCoords - [longitude, latitude] ⚠️ ORS format
 * @param {Array} endCoords - [longitude, latitude]
 * @param {string} currentMilestoneState - "ON_THE_WAY" | "PATIENT_ONBOARD" etc.
 */
export const getOptimizedEmergencyRoute = async (emergencyId, startCoords, endCoords, currentMilestoneState = "ON_THE_WAY") => {
  try {
    const response = await orsClient.post("/driving-car/geojson", {
      coordinates: [startCoords, endCoords],
    });

    const routeData = response.data.features[0];
    const properties = routeData.properties;

    const baseDistanceKm = (properties.summary.distance / 1000).toFixed(1);
    const baseDurationMins = properties.summary.duration / 60;

    const traffic = getRandomTrafficMultiplier();
    const trafficAdjustedDurationMins = Math.round(baseDurationMins * traffic.factor);

    // Reconstruct geo array for Leaflet drawing container paths [Lat, Lng]
    const geometryPolyline = routeData.geometry.coordinates.map((coord) => [
      coord[1], // Latitude
      coord[0], // Longitude
    ]);

    // ✅ BACKEND FIREBASE LINK: Pushes live trip values directly to your verified DB model schema
    if (emergencyId && currentMilestoneState !== "REACHED_VICTIM") {
      const tripDocRef = doc(db, EMERGENCY_COLLECTION, emergencyId);
      
      // Dynamic metric calculation swaps depending on your hand-written sheet guidelines
      if (currentMilestoneState === "PATIENT_ONBOARD") {
        await updateDoc(tripDocRef, {
          hospital_distance: `${baseDistanceKm} km`,
          hospital_ETA: trafficAdjustedDurationMins,
          status: "PATIENT_ONBOARD"
        });
      } else {
        await updateDoc(tripDocRef, {
          distance_estimated: `${baseDistanceKm} km`,
          eta_estimated: trafficAdjustedDurationMins,
          traffic_condition: traffic.status
        });
      }
    }

    return {
      coordinates: geometryPolyline,
      distance: `${baseDistanceKm} km`,
      eta: `${trafficAdjustedDurationMins} mins`,
      trafficCondition: traffic.status
    };
  } catch (error) {
    console.error("OpenRouteService Routing API failure. Booting fallback line mapping layouts:", error.message);
    return getFallbackMockRoute(startCoords, endCoords);
  }
};

const getFallbackMockRoute = (start, end) => {
  return {
    coordinates: [
      [start[1], start[0]],
      [(start[1] + end[1]) / 2, (start[0] + end[0]) / 2],
      [end[1], end[0]],
    ],
    distance: "2.1 km",
    eta: "6 mins",
    trafficCondition: "Moderate Traffic"
  };
};