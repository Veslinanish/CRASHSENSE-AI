import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAnHoczNqmxrrt0QAsPpC4GqmVsnvhL0e0",
  authDomain: "crashsenseai.firebaseapp.com",
  projectId: "crashsenseai",
  storageBucket: "crashsenseai.firebasestorage.app",
  messagingSenderId: "918602518648",
  appId: "1:918602518648:web:d9d1fb6e62a0e7e9615d8d",
  measurementId: "G-3LB0K9CT3Y"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);