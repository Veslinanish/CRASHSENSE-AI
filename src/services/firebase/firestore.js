import { db } from "./config";
import { 
  collection, 
  addDoc, 
  doc, 
  updateDoc, 
  onSnapshot, 
  query, 
  where, 
  orderBy 
} from "firebase/firestore";

/**
 * ============================================================================
 * 👤 1. USER INTERFACE FUNCTIONS
 * ============================================================================
 */

/**
 * 🚨 Step A: AI Detects Accident
 * Initializes a temporary, unverified incident log with a PENDING verification state.
 */
export const initializeTelemetryAlert = async (telemetryData) => {
  const emergenciesRef = collection(db, "emergencies");
  return await addDoc(emergenciesRef, {
    ...telemetryData,
    status: "PENDING_VERIFICATION", // Triggers User Confirmation Popup UI
    createdAt: new Date().toISOString()
  });
};

/**
 * 🧠 Step B: User Response Logic
 * Handles the user selection from the Emergency Confirmation Popup screen.
 * * @param {string} incidentId - The targeted document reference ID
 * @param {string} dynamicAction - Expects "NEED_HELP", "I_AM_SAFE", or "TIMEOUT_DISPATCH"
 */
export const handleUserConfirmation = async (incidentId, dynamicAction) => {
  const incidentDoc = doc(db, "emergencies", incidentId);
  
  let targetStatus = "PENDING_DISPATCH";
  if (dynamicAction === "I_AM_SAFE") targetStatus = "CANCELLED_FALSE_POSITIVE";
  if (dynamicAction === "TIMEOUT_DISPATCH") targetStatus = "AUTOMATIC_TIMEOUT_DISPATCH";

  return await updateDoc(incidentDoc, {
    status: targetStatus,
    userVerifiedAt: new Date().toISOString()
  });
};


/**
 * ============================================================================
 * 🚑 2. AMBULANCE DRIVER INTERFACE FUNCTIONS
 * ============================================================================
 */

/**
 * ⚡ Step C: Accept / Reject System
 * Changes status when an assigned or nearby driver hits "Accept" on their screen popup.
 */
export const handleDriverResponse = async (incidentId, driverId, vehicleNumber) => {
  const incidentDoc = doc(db, "emergencies", incidentId);
  return await updateDoc(incidentDoc, {
    status: "ON_THE_WAY", // Pulls driver onto the AI Route Optimization page
    assignedDriverId: driverId,
    vehicleNumber: vehicleNumber,
    acceptedAt: new Date().toISOString()
  });
};

/**
 * 📡 Step D: Progress Status Timeline Updates
 * Drives your StatusUpdate.jsx timeline checkpoints ("Reached Victim", "Patient Onboard", etc.)
 * @param {string} statusMilestone - "REACHED_VICTIM" | "PATIENT_ONBOARD" | "REACHED_HOSPITAL"
 */
export const updateDriverMilestone = async (incidentId, statusMilestone) => {
  const incidentDoc = doc(db, "emergencies", incidentId);
  return await updateDoc(incidentDoc, {
    status: statusMilestone,
    lastUpdateProgressAt: new Date().toISOString()
  });
};


/**
 * ============================================================================
 * 🏢 3. ORGANIZATION INTERFACE & LIVE PIPELINE STREAMS
 * ============================================================================
 */

/**
 * 🚓 Step E: Optional Support Coordination Panel
 * Allows the driver or organization to flag extra support assets mid-route.
 * @param {object} services - E.g., { policeNotified: true, towingRequested: false }
 */
export const dispatchSupportServices = async (incidentId, services) => {
  const incidentDoc = doc(db, "emergencies", incidentId);
  return await updateDoc(incidentDoc, {
    supportServices: services,
    supportDispatchedAt: new Date().toISOString()
  });
};

/**
 * 📊 Live Monitor Streams for dashboards
 * Subscribes to active emergencies. Keeps the user tracking UI, driver terminal feed,
 * and central organization map constantly synced in real time.
 */
export const subscribeToGlobalEmergencies = (onUpdate) => {
  const q = query(
    collection(db, "emergencies"),
    where("status", "not-in", ["CANCELLED_FALSE_POSITIVE", "RESOLVED"])
  );

  return onSnapshot(q, (snapshot) => {
    const activePipeline = [];
    snapshot.forEach((doc) => {
      activePipeline.push({ id: doc.id, ...doc.data() });
    });
    onUpdate(activePipeline);
  }, (error) => {
    console.error("Live monitoring map synchronization broken:", error);
  });
};

/**
 * 🏆 Step F: Emergency Completed Handshake
 */
export const resolveEmergencyCase = async (incidentId) => {
  const incidentDoc = doc(db, "emergencies", incidentId);
  return await updateDoc(incidentDoc, {
    status: "RESOLVED",
    closedAt: new Date().toISOString()
  });
};