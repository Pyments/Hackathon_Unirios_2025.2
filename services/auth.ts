import { auth, db } from "@/FirebaseConfig";
import { User } from "@/types/User";
import {
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  User as FirebaseUser,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

export const FIREBASE_COLLECTIONS = {
  USERS: "users",
  GROUPS: "groups",
  HABITS: "habits",
  CHECKINS: "checkIns",
} as const;

export const createUserDocument = async (
  firebaseUser: FirebaseUser
): Promise<User> => {
  const userData: User = {
    uid: firebaseUser.uid,
    email: firebaseUser.email || "",
    name: firebaseUser.displayName || "",
    createdAt: new Date().toISOString(),
    groups: [],
  };
  await setDoc(doc(db, FIREBASE_COLLECTIONS.USERS, firebaseUser.uid), userData);
  return userData;
};

export const getUserData = async (
  firebaseUser: FirebaseUser
): Promise<User | null> => {
  const userDoc = await getDoc(
    doc(db, FIREBASE_COLLECTIONS.USERS, firebaseUser.uid)
  );
  if (userDoc.exists()) {
    return userDoc.data() as User;
  }
  return null;
};

export const signIn = async (email: string, password: string) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result;
};

export const signUp = async (email: string, password: string) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );
  if (userCredential.user) {
    await createUserDocument(userCredential.user);
  }
  return userCredential;
};

export const signOut = async () => {
  return await firebaseSignOut(auth);
};

export const logoutWithNavigation = async () => {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    throw error;
  }
};
