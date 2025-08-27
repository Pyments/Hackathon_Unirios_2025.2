import { auth, db, FIREBASE_COLLECTIONS } from '@/lib/firebase';
import { User } from '@/types/User';
import {
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  User as FirebaseUser,
  signInWithEmailAndPassword
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export const createUserDocument = async (firebaseUser: FirebaseUser): Promise<User> => {
  const userData: User = {
    uid: firebaseUser.uid,
    email: firebaseUser.email || '',
    name: firebaseUser.displayName || '',
    createdAt: new Date().toISOString(),
    groups: [],
  };
  await setDoc(doc(db, FIREBASE_COLLECTIONS.USERS, firebaseUser.uid), userData);
  return userData;
};

export const getUserData = async (firebaseUser: FirebaseUser): Promise<User | null> => {
  const userDoc = await getDoc(doc(db, FIREBASE_COLLECTIONS.USERS, firebaseUser.uid));
  if (userDoc.exists()) {
    return userDoc.data() as User;
  }
  return null;
};

export const signIn = async (email: string, password: string) => {
  console.log("Signing in:", email);
  var a = await signInWithEmailAndPassword(auth, email, password);
  console.log("Sign-in successful for:", email);
  return a;
};

export const signUp = async (email: string, password: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  if (userCredential.user) {
    await createUserDocument(userCredential.user);
  }
  return userCredential;
};

export const signOut = async () => {
  return await firebaseSignOut(auth);
};
