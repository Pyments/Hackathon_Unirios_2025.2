export interface Habit {
  habitId?: string;
  title: string;
  description?: string;
  timesPerDay: number;
  createdAt: string;
  completed?: boolean;
  completedAt?: string;
}