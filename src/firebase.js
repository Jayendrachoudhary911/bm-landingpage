import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyCP_l2uREbRMcV6aHhB8yZXK7NdGNltxpA",
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "bunk-mates-beccc.firebaseapp.com",
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "bunk-mates-beccc",
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "bunk-mates-beccc.firebasestorage.app",
    messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "37810808180",
    appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:37810808180:web:94ca726e3c8f195a26f821",
    measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || "G-Y78WBDGF5Z"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
