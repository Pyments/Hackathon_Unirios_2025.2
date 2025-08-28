import { db, FIREBASE_COLLECTIONS } from "@/FirebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export const markDailyStreak = async (userId: string): Promise<void> => {
  const userRef = doc(db, FIREBASE_COLLECTIONS.USERS, userId);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists()) {
    throw new Error('Usuário não encontrado');
  }

  const userData = userDoc.data();
  const lastUpdate = userData.lastStreakUpdate ? new Date(userData.lastStreakUpdate) : null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // If lastUpdate exists and is from today, don't update streak
  if (lastUpdate && lastUpdate >= today) {
    return;
  }

  let currentStreak = userData.streak || 0;
  currentStreak += 1;

  await updateDoc(userRef, { 
    streak: currentStreak,
    lastStreakUpdate: now.toISOString()
  });
}