import { Habit } from './Habit';

export interface User{
  uid: string;
  name: string;
  email: string;
  createdAt: string;
  groups: string[];
}

export interface UserHabit extends Habit {
  userId: string;
}
