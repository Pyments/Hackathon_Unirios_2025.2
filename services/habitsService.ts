import { db, FIREBASE_COLLECTIONS } from "@/FirebaseConfig";
import { Habit } from "@/types/Habit";
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, setDoc, where } from "firebase/firestore";
import { markDailyStreak } from "./userService";

export const createUserHabit = async (habit: Habit): Promise<Habit> => {
  const habitRef = doc(collection(db, FIREBASE_COLLECTIONS.USERS, habit.createdBy!, FIREBASE_COLLECTIONS.HABITS));
  await setDoc(habitRef, {
    ...habit,
    habitId: habitRef.id
  });
  return {...habit, habitId: habitRef.id};
};

export const getUserHabits = async (userId: string): Promise<Habit[]> => {
  const habitsRef = collection(db, FIREBASE_COLLECTIONS.USERS, userId!, FIREBASE_COLLECTIONS.HABITS);
  const q = query(
    habitsRef,
    where("createdBy", "==", userId),
    orderBy("createdAt", "desc")
  );
  // console.log(userId);
  const querySnapshot = await getDocs(q);
  const habits: Habit[] = [];
  
  querySnapshot.forEach((doc) => {
    habits.push(doc.data() as Habit);
  });
  // console.log("habitos do user", habits);
  return habits;
};

export const getUserHabitById = async (userId: string, habitId: string): Promise<Habit | null> => {
  const habitRef = doc(db, FIREBASE_COLLECTIONS.USERS, userId, FIREBASE_COLLECTIONS.HABITS, habitId);
  const habitSnap = await getDoc(habitRef);
  
  if (!habitSnap.exists())
    return null;
  
  return habitSnap.data() as Habit;
}

export const deleteUserHabit = async (habitId: string): Promise<void> => {
  await deleteDoc(doc(db, FIREBASE_COLLECTIONS.HABITS, habitId));
};

export const markHabitCompleted = async (userId: string, habitId: string): Promise<void> => {
  try {
    await checkInHabit(userId, habitId);

    const habitData = await getUserHabitById(userId, habitId);
    const timesPerDay = habitData?.timesPerDay || 1;

    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0)).toISOString();
    const endOfDay = new Date(today.setHours(23, 59, 59, 999)).toISOString();

    const checkInsQuery = query(
      collection(db, FIREBASE_COLLECTIONS.USERS, userId, FIREBASE_COLLECTIONS.HABITS, habitId, FIREBASE_COLLECTIONS.CHECKINS),
      where('date', '>=', startOfDay),
      where('date', '<=', endOfDay)
    );
    const checkInsSnapshot = await getDocs(checkInsQuery);
    const dailyCheckInsCount = checkInsSnapshot.size;

    if (dailyCheckInsCount >= timesPerDay) {
      await markDailyStreak(userId);
    }
  } catch (error) {
    
  }
}

const checkInHabit = async (userId: string, habitId: string): Promise<void> => {
  await addDoc(collection(db, FIREBASE_COLLECTIONS.USERS, userId, FIREBASE_COLLECTIONS.HABITS, habitId, FIREBASE_COLLECTIONS.CHECKINS),
  {
    userId,
    date: new Date().toISOString(),
  });
}