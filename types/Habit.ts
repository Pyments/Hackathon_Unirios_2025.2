export interface Habit {
  habitId: string;
  title: string;
  description?: string;
  timesPerDay: number;
  createdAt: string;
  createdBy?: string;
}