
import { db, FIREBASE_COLLECTIONS } from "@/FirebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export const markDailyStreak = async (userId: string): Promise<void> => {
  const userRef = doc(db, FIREBASE_COLLECTIONS.USERS, userId);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists()) {
    throw new Error('Usuário não encontrado');
  }
  let currentStreak = userDoc.data().streak || 0;

  currentStreak += 1;

  await updateDoc(userRef, { streak: currentStreak });
}