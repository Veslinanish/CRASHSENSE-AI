import { db } from "../firebase/config";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";

// ✅ FIXED: Using "emergency_setup" to match your exact Firestore database collection name
const TARGET_COLLECTION = "emergency_setup";

/**
 * ⚡ Step 1: Accept Incoming Incident Call
 * Triggered when the driver clicks "Start Navigation" on the popup modal.
 */
export const acceptEmergencyIncident = async (emergencyId, driverId, vehicleNumber) => {
  if (!emergencyId) return null;
  try {
    const incidentDocRef = doc(db, TARGET_COLLECTION, emergencyId);
    await updateDoc(incidentDocRef, {
      status: "ON_THE_WAY",
      ambulance_assigned: driverId,
      vehicle_no: vehicleNumber,
      accepted_at: serverTimestamp(),
      accident_Detected: true // Forces Telemetry component to show "IMPACT SPOTTED"
    });
    return true;
  } catch (error) {
    console.error("Error updating incident status to ON_THE_WAY:", error);
    throw error;
  }
};

/**
 * ❌ Step 2: Decline / Reject Incident Call
 * Triggered if the driver declines or the 15-second countdown timer reaches 0.
 */
export const declineEmergencyIncident = async (emergencyId) => {
  if (!emergencyId) return null;
  try {
    const incidentDocRef = doc(db, TARGET_COLLECTION, emergencyId);
    await updateDoc(incidentDocRef, {
      status: "REJECTED_BY_DRIVER",
      ambulance_assigned: "" // Clears the driver allocation spot so other units can grab it
    });
    return true;
  } catch (error) {
    console.error("Error resetting dispatch assignment flags:", error);
    throw error;
  }
};

/**
 * 📡 Step 3: Global Progress Milestone Advancements
 * Triggered step-by-step when clicking buttons on the Status Flow Accelerator.
 * @param {string} nextMilestone - "REACHED_VICTIM" | "PATIENT_ONBOARD" | "REACHED_HOSPITAL"
 */
export const advanceDriverMilestone = async (emergencyId, nextMilestone) => {
  if (!emergencyId) return null;
  try {
    const incidentDocRef = doc(db, TARGET_COLLECTION, emergencyId);
    await updateDoc(incidentDocRef, {
      status: nextMilestone,
      last_updated_at: serverTimestamp()
    });
    return true;
  } catch (error) {
    console.error(`Failed to execute milestone shift to [${nextMilestone}]:`, error);
    throw error;
  }
};

/**
 * 🏥 Step 4: Finalize Mission & Clear Dashboard
 * Closes out the active ticket once the victim is successfully transferred to the hospital.
 */
export const finalizeEmergencyMission = async (emergencyId) => {
  if (!emergencyId) return null;
  try {
    const incidentDocRef = doc(db, TARGET_COLLECTION, emergencyId);
    await updateDoc(incidentDocRef, {
      status: "COMPLETED",
      closed_at: serverTimestamp()
    });
    return true;
  } catch (error) {
    console.error("Failed to execute data closeout tracking logs:", error);
    throw error;
  }
};