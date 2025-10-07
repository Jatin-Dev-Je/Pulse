export interface ProgressOverview {
  completedSessions: number;
  streak: number;
  mastery: number;
  upcomingGoals: Array<{
    id: string;
    title: string;
    dueDate: string;
  }>;
}
