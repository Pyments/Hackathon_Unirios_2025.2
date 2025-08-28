import { db, FIREBASE_COLLECTIONS } from "@/FirebaseConfig";
import { Habit } from "@/types/Habit";
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, updateDoc, where } from "firebase/firestore";
import { markDailyStreak } from "./userService";

export const createUserHabit = async (userId: string, habit: Habit): Promise<Habit> => {
  const habitRef = await addDoc(
    collection(db, FIREBASE_COLLECTIONS.USERS, userId, FIREBASE_COLLECTIONS.HABITS),
    habit
  );
  return {...habit, habitId: habitRef.id, completed: false};
};

export const getUserHabits = async (userId: string): Promise<Habit[]> => {
  if (!userId) throw new Error('ID do usuário não especificado');

  const habitsRef = collection(db, FIREBASE_COLLECTIONS.USERS, userId!, FIREBASE_COLLECTIONS.HABITS);
  const q = query(habitsRef, orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);
  const habits: Habit[] = [];
  
  querySnapshot.forEach((doc) => {
    habits.push({ habitId: doc.id, ...doc.data() }as Habit );
  });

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

export const markHabitCompleted = async (userId: string, habitId: string): Promise<Habit> => {
  try {
    const habitData = await getUserHabitById(userId, habitId);
    
    if (!habitData) {
      throw new Error("Hábito não encontrado");
    }

    if (habitData.completed) {
      throw new Error("Hábito já foi concluído hoje");
    }

    await checkInHabit(userId, habitId);

    const timesPerDay = habitData.timesPerDay || 1;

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
      const habitRef = doc(db, FIREBASE_COLLECTIONS.USERS, userId, FIREBASE_COLLECTIONS.HABITS, habitId);
      await updateDoc(habitRef, {
        completed: true,
        completedAt: new Date().toISOString()
      });
      
      return {
        ...habitData,
        completed: true,
        completedAt: new Date().toISOString()
      };
    }

    return habitData;
  } catch (error) {
    console.error("Erro ao marcar hábito como concluído:", error);
    throw error;
  }
}

const checkInHabit = async (userId: string, habitId: string): Promise<void> => {
  await addDoc(collection(db, FIREBASE_COLLECTIONS.USERS, userId, FIREBASE_COLLECTIONS.HABITS, habitId, FIREBASE_COLLECTIONS.CHECKINS),
  {
    userId,
    date: new Date().toISOString(),
  });
}