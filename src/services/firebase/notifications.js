import { db } from "./config";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { doc, updateDoc, setDoc } from "firebase/firestore";

export const messaging = getMessaging();

/**
 * 🔑 1. USER & DRIVER REGISTRY: Request and Store FCM Token
 * Requests standard browser notification permissions and updates the user's/driver's
 * Firestore document with their device push token.
 * * @param {string} userId - The unique Auth UID of the user or driver
 * @param {string} userRole - "user" | "driver" | "organization"
 */
export const requestAndSaveNotificationToken = async (userId, userRole) => {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.warn("Notification permissions denied by the browser client.");
      return null;
    }

    // Retrieve device token (Requires a configured public VAPID key from Firebase console settings)
    const currentToken = await getToken(messaging, {
      vapidKey: "BGO9IQWOAJuCstHPP9hYDbIgrGHBPgPnperVYtgD9wutEY8yhPLojHKmLiY5sVpvtl2cew2a9Ukr3ydmw8hhO3M"
    });

    if (currentToken) {
      // Save directly to the device tokens collection mapped by role
      await setDoc(doc(db, "device_tokens", userId), {
        token: currentToken,
        userId,
        role: userRole,
        lastUpdated: new Date().toISOString()
      });
      console.log(`FCM Token registered successfully for: ${userRole}`);
      return currentToken;
    }
  } catch (error) {
    console.error("Error retrieving or saving FCM push token registry:", error);
  }
};

/**
 * 👤 2. USER INTERFACE: Listen for Background Tracking Updates
 * Listens for incoming push alerts while the application is in the foreground.
 * Updates the user with information like "Ambulance Dispatched" or "ETA: 5 Mins".
 */
export const listenToForegroundTrackingNotifications = (onNotificationReceived) => {
  return onMessage(messaging, (payload) => {
    console.log("Foreground tracking payload intercepted:", payload);
    
    // Trigger callback to update UI notification banners or maps in real time
    if (onNotificationReceived) {
      onNotificationReceived({
        title: payload.notification?.title || "Tracking Alert",
        body: payload.notification?.body || "Status pipeline updated.",
        data: payload.data
      });
    }
  });
};

/**
 * ⚡ 3. STATE DISPATCH TRIGGER (MOCK/SERVER HELPERS)
 * In production, these FCM payloads are securely sent from Cloud Functions or a backend server 
 * to protect private client keys. Here is how they are structured for your project:
 */

/**
 * 🚨 Scenario A: Telemetry Trigger -> Unconscious Dispatch Notification
 * Dispatched automatically to the central organization dashboard and nearby drivers 
 * when the 15-second User Confirmation timer drops to zero without a response.
 */
export const sendAutomaticTimeoutPayload = (incidentId, coordinates) => {
  return {
    notification: {
      title: "🚨 UNRESPONSIVE USER - DISPATCH STARTED",
      body: `AI tracking assumes unconscious victim at coordinates: ${coordinates.lat}, ${coordinates.lng}`
    },
    data: {
      incidentId,
      severity: "CRITICAL",
      type: "AUTOMATIC_TIMEOUT"
    }
  };
};

/**
 * 🚑 Scenario B: Broadcast Active Incident to Nearby Driver
 * Triggered the instant a user taps "NEED HELP" or a countdown ends, sending an immediate 
 * alert directly to the driver's screen.
 */
export const sendDriverEmergencyPopupPayload = (incidentId, distance, locationName) => {
  return {
    notification: {
      title: "⚠️ CRITICAL ACCIDENT DETECTED",
      body: `New active incident located ${distance} away near ${locationName}.`
    },
    data: {
      incidentId,
      distance,
      location: locationName,
      click_action: "/emergency-requests" // Direct interface redirect route target
    }
  };
};

/**
 * 🏥 Scenario C: Paramedic -> Hospital Emergency Ward Alert
 * Triggered from HospitalTransfer.jsx when the driver clicks "Notify Hospital" 
 * to share treatment logs or incoming ETA summaries.
 */
export const sendHospitalTransferPayload = (incidentId, eta, conditionNotes) => {
  return {
    notification: {
      title: "🚑 INCOMING AMBULANCE ALERT",
      body: `Critical trauma incoming. ETA: ${eta}. Notes: ${conditionNotes}`
    },
    data: {
      incidentId,
      eta,
      action: "/hospital-transfer"
    }
  };
};