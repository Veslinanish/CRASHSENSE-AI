import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyAnHoczNqmxrrt0QAsPpC4GqmVsnvhL0e0",
  authDomain: "crashsenseai.firebaseapp.com",
  databaseURL: "https://crashsenseai-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "crashsenseai",
  storageBucket: "crashsenseai.firebasestorage.app",
  messagingSenderId: "918602518648",
  appId: "1:918602518648:web:d9d1fb6e62a0e7e9615d8d",
  measurementId: "G-3LB0K9CT3Y"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);
export const messaging = getMessaging(app);