export interface Habit {
  habitId: string;
  title: string;
  description?: string;
  frequency: {
    type: "daily" | "weekly" | "monthly" | "custom";
    details?: {
      daysOfWeek?: number[];
    };
  };
  timesPerDay: number;
  createdAt: string;
  createdBy?: string;
}
