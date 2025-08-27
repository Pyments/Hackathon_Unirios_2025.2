import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
  apiKey: "AIzaSyAFUQSaRpktDWkPxuBAQROB5DuMR4jMgEE",
  authDomain: "hackathon-4ac37.firebaseapp.com",
  projectId: "hackathon-4ac37",
  storageBucket: "hackathon-4ac37.firebasestorage.app",
  messagingSenderId: "369102388760",
  appId: "1:369102388760:web:90dd57898618597f5f4d6d",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Firebase collections constants
export const FIREBASE_COLLECTIONS = {
  USERS: "users",
  GROUPS: "groups",
  HABITS: "habits",
  CHECKINS: "checkIns",
} as const;

export default firebaseConfig;
