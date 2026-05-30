import { auth, db } from "./config";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  signInWithPopup,
  GoogleAuthProvider 
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// 🔒 Unique Regex pattern enforcing official ambulance institution domain access control
export const AMBULANCE_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@ambulance\.ac\.in$/;

// ✅ FIXED: Enforces at least 8 characters, 1 uppercase, 1 lowercase, 1 number, and 1 special character
export const STRONG_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$/;

/**
 * 🚑 1. OFFICIAL AMBULANCE DRIVER SIGNUP (WITH RBAC DOMAIN CHECK)
 */
export const registerDriver = async (email, password, userName, phoneNo, ambulanceNo) => {
  if (!AMBULANCE_EMAIL_REGEX.test(email)) {
    throw new Error("Access Denied: You must use an authorized institutional address ending with @ambulance.ac.in to register as a driver.");
  }

  if (!STRONG_PASSWORD_REGEX.test(password)) {
    throw new Error("Weak Password: Must be at least 8 characters long and include an uppercase letter, lowercase letter, a number, and a special character.");
  }

  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  
  await setDoc(doc(db, "users", user.uid), {
    createdAt: serverTimestamp(),
    email: email,
    phone_no: phoneNo,
    role: "driver",
    uid: user.uid,
    user_name: userName
  });

  await setDoc(doc(db, "driverSetup", user.uid), {
    ambulance_no: ambulanceNo,
    currentLocation: { latitude: 0, longitude: 0 },
    driver_id: user.uid,
    driver_name: userName,
    status: "AVAILABLE"
  });
  
  return user;
};

/**
 * 🌐 2. GOOGLE AUTHENTICATION WITH SINGLE-SIGN-ON SECURITY GATING
 */
export const loginDriverWithGoogle = async (ambulanceNoPlaceholder = "PENDING_ASSIGNMENT") => {
  const userCredential = await signInWithPopup(auth, googleProvider);
  const user = userCredential.user;

  if (!AMBULANCE_EMAIL_REGEX.test(user.email)) {
    await signOut(auth);
    throw new Error("Access Denied: Google Account email must match the institutional '@ambulance.ac.in' domain.");
  }

  const docRef = doc(db, "users", user.uid);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    await setDoc(docRef, {
      createdAt: serverTimestamp(),
      email: user.email,
      phone_no: user.phoneNumber || "N/A",
      role: "driver",
      uid: user.uid,
      user_name: user.displayName || "Google Driver"
    });

    await setDoc(doc(db, "driverSetup", user.uid), {
      ambulance_no: ambulanceNoPlaceholder,
      currentLocation: { latitude: 0, longitude: 0 },
      driver_id: user.uid,
      driver_name: user.displayName || "Google Driver",
      status: "AVAILABLE"
    });
  }

  return user;
};

/**
 * 🔑 3. SECURE ROLE-BASED APPLICATION GATEWAY LOGIN
 */
export const loginAmbulanceDriver = async (email, password) => {
  if (!AMBULANCE_EMAIL_REGEX.test(email)) {
    throw new Error("Access Denied: Authorized driver credentials must contain the '@ambulance.ac.in' suffix.");
  }

  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  
  // RBAC validation: ensure the user actually has the driver role in Firestore
  const docSnap = await getDoc(doc(db, "users", userCredential.user.uid));
  if (docSnap.exists() && docSnap.data().role !== "driver") {
    await signOut(auth);
    throw new Error("Access Denied: Unauthorized access role detection.");
  }

  return userCredential.user;
};

export const logoutUser = () => signOut(auth);

export const getUserProfile = async (uid) => {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
};