export type HabitCategory = 'health' | 'mind' | 'growth';

export interface Habit {
  id: string;
  name: string;
  category: HabitCategory;
  identityTag: string;
  streak: number;
  completedToday: boolean;
  completionHistory: string[]; // ISO date strings
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface UserProfile {
  id: string;
  name: string;
  identityStatement: string;
  createdAt: string;
}

export interface DailyStats {
  date: string;
  habitsCompleted: number;
  totalHabits: number;
  longestStreak: number;
}

export interface AppState {
  // User
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  updateIdentity: (statement: string) => void;
  
  // Habits
  habits: Habit[];
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'streak' | 'completedToday' | 'completionHistory'>) => void;
  toggleHabit: (id: string) => void;
  deleteHabit: (id: string) => void;
  
  // Chat
  messages: ChatMessage[];
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  
  // UI State
  isOnboarded: boolean;
  setOnboarded: (value: boolean) => void;
}
