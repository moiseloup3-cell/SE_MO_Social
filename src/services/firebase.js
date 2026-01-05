// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// VOTRE CONFIGURATION SE-MO
const firebaseConfig = {
  apiKey: "AIzaSyDHi-XZzKG5_VI9J2eDxKNE1vMg3va1S3E",
  authDomain: "se-mo-29cf2.firebaseapp.com",
  projectId: "se-mo-29cf2",
  storageBucket: "se-mo-29cf2.firebasestorage.app",
  messagingSenderId: "1082060163412",
  appId: "1:1082060163412:web:92c6ad7291fa28049360c1"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Exporter les services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;