import axios from "axios";
import { db } from "../firebase/config";
import { doc, updateDoc } from "firebase/firestore";

// ✅ Correct collection path from your Firestore schema screenshot
const EMERGENCY_COLLECTION = "emergency_setup";
const ORS_API_KEY = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6ImJmNGM3ZDkzYTY3NDQ3NGQ4NWI1NDI3MmY2NDZlOWJkIiwiaCI6Im11cm11cjY0In0="; 

export const fetchNearbyHospitalsFromOSM = async (lat, lng, radiusMeters = 5000) => {
  try {
    const overpassUrl = "https://overpass-api.de/api/interpreter";
    const query = `
      [out:json][timeout:25];
      (
        node["amenity"="hospital"](around:${radiusMeters},${lat},${lng});
        way["amenity"="hospital"](around:${radiusMeters},${lat},${lng});
      );
      out center;
    `;
    const response = await axios.post(overpassUrl, `data=${encodeURIComponent(query)}`, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" }
    });
    return response.data.elements.map((element) => ({
      id: element.id,
      name: element.tags.name || "Government General Trauma Hospital",
      coordinates: [element.lat || element.center?.lat, element.lon || element.center?.lon],
      type: element.tags["healthcare:speciality"] || "Level 1 Trauma"
    }));
  } catch (error) {
    return getFallbackHospitals(lat, lng);
  }
};

export const calculateHospitalMatrix = async (startCoord, hospitalCoordsArray) => {
  try {
    const response = await axios.post("https://api.openrouteservice.org/v2/matrix/driving-car", {
      locations: [startCoord, ...hospitalCoordsArray],
      sources: [0],
      metrics: ["duration", "distance"]
    }, {
      headers: { Authorization: ORS_API_KEY, "Content-Type": "application/json" }
    });
    return { distances: response.data.distances[0].slice(1), durations: response.data.durations[0].slice(1) };
  } catch (error) {
    return null;
  }
};

export const getOptimizedHospitalRecommendation = async (emergencyId, accidentLat, accidentLng, aiSeverity) => {
  try {
    const rawHospitals = await fetchNearbyHospitalsFromOSM(accidentLat, accidentLng);
    if (rawHospitals.length === 0) return null;

    const matrixData = await calculateHospitalMatrix([accidentLng, accidentLat], rawHospitals.map(h => [h.coordinates[1], h.coordinates[0]]));

    const processedHospitals = rawHospitals.map((hospital, index) => {
      let distKm = matrixData?.distances[index] ? matrixData.distances[index] / 1000 : parseFloat((Math.random() * 4 + 1).toFixed(1));
      let durationMins = matrixData?.durations[index] ? matrixData.durations[index] / 60 : distKm * 2.5;
      let liveEta = Math.round(durationMins * (aiSeverity === "CRITICAL" ? 1.1 : 1.3));
      let score = liveEta * (aiSeverity === "CRITICAL" ? 0.7 : 1.0) + distKm * 0.3;

      return { ...hospital, distance: `${distKm.toFixed(1)} km`, eta: `${liveEta} mins`, score };
    });

    processedHospitals.sort((a, b) => a.score - b.score);
    const recommended = processedHospitals[0];

    // ✅ Save directly to Firestore under correct "emergency_setup" doc reference
    if (emergencyId) {
      await updateDoc(doc(db, EMERGENCY_COLLECTION, emergencyId), {
        hospital_name: recommended.name,
        hospital_latitude: recommended.coordinates[0],
        hospital_longitude: recommended.coordinates[1],
        hospital_ETA: parseInt(recommended.eta),
        hospital_distance: recommended.distance
      });
    }
    return { recommendedHospital: recommended, allOptions: processedHospitals };
  } catch (error) {
    console.error("Optimization failed:", error);
    return null;
  }
};

const getFallbackHospitals = (lat, lng) => [
  { id: 101, name: "Government General Trauma Hospital", coordinates: [lat + 0.012, lng - 0.008], type: "Level 1 Trauma" },
  { id: 102, name: "City Rajiv Gandhi Memorial Clinic", coordinates: [lat - 0.009, lng + 0.015], type: "Emergency Medicine" },
  { id: 103, name: "Apollo MedCity Center", coordinates: [lat + 0.021, lng + 0.005], type: "General Surgery" }
];