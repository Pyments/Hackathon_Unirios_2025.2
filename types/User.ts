import { Habit } from './Habit';

export interface User{
  uid: string;
  name: string;
  email: string;
  createdAt: string;
  groups: string[];
  streak?: number;
}

export interface UserHabit extends Habit {
  userId: string;
}
