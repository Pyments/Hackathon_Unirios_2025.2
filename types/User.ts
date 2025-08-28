export interface User{
  uid: string;
  name: string;
  email: string;
  createdAt: string;
  groups: string[];
  streak?: number;
  lastStreakUpdate?: string;
}