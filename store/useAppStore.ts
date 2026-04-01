import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, Habit, ChatMessage, UserProfile } from '@/types';
import { mockHabits, mockMessages, mockUser } from '@/data/mockData';

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // User state
      user: mockUser,
      
      setUser: (user: UserProfile) => set({ user }),
      
      updateIdentity: (statement: string) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, identityStatement: statement },
          });
        }
      },
      
      // Habits state
      habits: mockHabits,
      
      addHabit: (habitData) => {
        const newHabit: Habit = {
          ...habitData,
          id: generateId(),
          streak: 0,
          completedToday: false,
          completionHistory: [],
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          habits: [...state.habits, newHabit],
        }));
      },
      
      toggleHabit: (id: string) => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id !== id) return habit;
            
            const wasCompleted = habit.completedToday;
            const newCompletedToday = !wasCompleted;
            
            let newHistory = [...habit.completionHistory];
            let newStreak = habit.streak;
            
            if (newCompletedToday) {
              if (!newHistory.includes(today)) {
                newHistory.push(today);
              }
              newStreak = habit.streak + 1;
            } else {
              newHistory = newHistory.filter((date) => date !== today);
              newStreak = Math.max(0, habit.streak - 1);
            }
            
            return {
              ...habit,
              completedToday: newCompletedToday,
              completionHistory: newHistory,
              streak: newStreak,
            };
          }),
        }));
      },
      
      deleteHabit: (id: string) => {
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
        }));
      },
      
      // Chat state
      messages: mockMessages,
      
      addMessage: (messageData) => {
        const newMessage: ChatMessage = {
          ...messageData,
          id: generateId(),
          timestamp: new Date().toISOString(),
        };
        set((state) => ({
          messages: [...state.messages, newMessage],
        }));
      },
      
      // UI state
      isOnboarded: true,
      setOnboarded: (value: boolean) => set({ isOnboarded: value }),
    }),
    {
      name: 'lifecoach-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        habits: state.habits,
        messages: state.messages,
        isOnboarded: state.isOnboarded,
      }),
    }
  )
);

// Selectors for computed values
export const useHabitsByCategory = () => {
  const habits = useAppStore((state) => state.habits);
  return {
    health: habits.filter((h) => h.category === 'health'),
    mind: habits.filter((h) => h.category === 'mind'),
    growth: habits.filter((h) => h.category === 'growth'),
  };
};

export const useTodayProgress = () => {
  const habits = useAppStore((state) => state.habits);
  const completed = habits.filter((h) => h.completedToday).length;
  const total = habits.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percentage };
};

export const useTotalStreak = () => {
  const habits = useAppStore((state) => state.habits);
  return habits.reduce((sum, h) => sum + h.streak, 0);
};

export const useLongestStreak = () => {
  const habits = useAppStore((state) => state.habits);
  return Math.max(...habits.map((h) => h.streak), 0);
};
