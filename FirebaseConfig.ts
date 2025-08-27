import { FirebaseApp, getApps, initializeApp } from "@firebase/app";
import {
  Auth,
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "@firebase/auth";
import {
  Firestore,
  getFirestore,
  initializeFirestore,
} from "@firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyAFUQSaRpktDWkPxuBAQROB5DuMR4jMgEE",
  authDomain: "hackathon-4ac37.firebaseapp.com",
  projectId: "hackathon-4ac37",
  storageBucket: "hackathon-4ac37.firebasestorage.app",
  messagingSenderId: "369102388760",
  appId: "1:369102388760:web:90dd57898618597f5f4d6d",
};

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage),
  });
  db = initializeFirestore(app, {
    experimentalForceLongPolling: true,
  });
} else {
  app = getApps()[0];
  auth = getAuth(app);
  db = getFirestore(app);
}

const FIREBASE_COLLECTIONS = {
  USERS: "users",
  GROUPS: "groups",
  HABITS: "habits",
  CHECKINS: "checkIns",
} as const;

export { app, auth, db, FIREBASE_COLLECTIONS };
