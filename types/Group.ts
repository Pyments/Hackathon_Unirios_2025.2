export interface Group {
  groupId: string;
  name: string;
  description: string;
  creatorId: string;
  members: string[];
  createdAt: string;
}

export interface GroupHabit {
  habitId: string;
  title: string;
  description: string;
  frequency: {
    type: "daily" | "weekly" | "monthly" | "custom";
    details?: {
      daysOfWeek?: number[];
    };
  };
  createdBy: string;
  createdAt: string;
}

export interface GroupCheckIn {
  checkInId: string;
  userId: string;
  date: string;
  notes: string;
}
