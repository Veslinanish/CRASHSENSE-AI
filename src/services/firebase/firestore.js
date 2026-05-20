import { db } from "./config";
import { collection, addDoc, doc, updateDoc, onSnapshot, query, where } from "firebase/firestore";

export const createEmergencyRecord = async (telemetryData) => {
  const emergencyRef = collection(db, "emergencies");
  return await addDoc(emergencyRef, {
    ...telemetryData,
    status: "PENDING",
    timestamp: new Date().toISOString()
  });
};

export const subscribeToActiveEmergencies = (onUpdate) => {
  const q = query(collection(db, "emergencies"), where("status", "!=", "RESOLVED"));
  return onSnapshot(q, (snapshot) => {
    const incidents = [];
    snapshot.forEach((doc) => incidents.push({ id: doc.id, ...doc.data() }));
    onUpdate(incidents);
  });
};

export const updateEmergencyStatus = async (incidentId, statusMetadata) => {
  const incidentDoc = doc(db, "emergencies", incidentId);
  return await updateDoc(incidentDoc, statusMetadata);
};