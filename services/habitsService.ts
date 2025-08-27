import { db, FIREBASE_COLLECTIONS } from "@/lib/firebase";
import { Habit } from "@/types/Habit";
import { collection, deleteDoc, doc, getDocs, orderBy, query, setDoc, where } from "firebase/firestore";

export const createUserHabit = async (habit: Habit): Promise<Habit> => {
  await setDoc(doc(db, FIREBASE_COLLECTIONS.HABITS, habit.habitId), habit);
  return habit;
};

export const getUserHabits = async (userId: string): Promise<Habit[]> => {
  const habitsRef = collection(db, FIREBASE_COLLECTIONS.HABITS);
  const q = query(
    habitsRef,
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  
  const querySnapshot = await getDocs(q);
  const habits: Habit[] = [];
  
  querySnapshot.forEach((doc) => {
    habits.push(doc.data() as Habit);
  });
  
  return habits;
};

export const deleteUserHabit = async (habitId: string): Promise<void> => {
  await deleteDoc(doc(db, FIREBASE_COLLECTIONS.HABITS, habitId));
};

