import { Habit, ChatMessage, UserProfile } from '@/types';

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
const twoDaysAgo = new Date(Date.now() - 172800000).toISOString().split('T')[0];

export const mockUser: UserProfile = {
  id: '1',
  name: 'Grace',
  identityStatement: 'I am becoming disciplined, focused, and healthy.',
  createdAt: twoDaysAgo,
};

export const mockHabits: Habit[] = [
  {
    id: '1',
    name: 'Morning Meditation',
    category: 'mind',
    identityTag: 'mindful person',
    streak: 7,
    completedToday: true,
    completionHistory: [today, yesterday, twoDaysAgo],
    createdAt: twoDaysAgo,
  },
  {
    id: '2',
    name: 'Exercise 30 mins',
    category: 'health',
    identityTag: 'fit person',
    streak: 5,
    completedToday: false,
    completionHistory: [yesterday, twoDaysAgo],
    createdAt: twoDaysAgo,
  },
  {
    id: '3',
    name: 'Read 20 pages',
    category: 'growth',
    identityTag: 'lifelong learner',
    streak: 12,
    completedToday: true,
    completionHistory: [today, yesterday, twoDaysAgo],
    createdAt: twoDaysAgo,
  },
  {
    id: '4',
    name: 'Drink 8 glasses of water',
    category: 'health',
    identityTag: 'healthy person',
    streak: 3,
    completedToday: false,
    completionHistory: [yesterday],
    createdAt: yesterday,
  },
  {
    id: '5',
    name: 'Journal before bed',
    category: 'mind',
    identityTag: 'reflective person',
    streak: 4,
    completedToday: false,
    completionHistory: [yesterday, twoDaysAgo],
    createdAt: twoDaysAgo,
  },
  {
    id: '6',
    name: 'Learn something new',
    category: 'growth',
    identityTag: 'curious person',
    streak: 8,
    completedToday: true,
    completionHistory: [today, yesterday, twoDaysAgo],
    createdAt: twoDaysAgo,
  },
  {
    id: '7',
    name: 'No phone first hour',
    category: 'mind',
    identityTag: 'focused person',
    streak: 2,
    completedToday: false,
    completionHistory: [yesterday],
    createdAt: yesterday,
  },
];

export const mockMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: "Good morning! I noticed you've been crushing your meditation streak - 7 days strong! 🧘‍♀️ That's building real momentum toward becoming the mindful person you want to be.",
    timestamp: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '2',
    role: 'user',
    content: "Thanks! I'm struggling with exercise though. Any tips?",
    timestamp: new Date(Date.now() - 3500000).toISOString(),
  },
  {
    id: '3',
    role: 'assistant',
    content: "I hear you. Here's what I've noticed: you're great with morning habits (meditation at 7 AM is solid). What if we linked exercise to that? Right after meditation, just 10 minutes of movement. Start small - a fit person shows up consistently, not perfectly. Want to try a 10-min morning walk tomorrow?",
    timestamp: new Date(Date.now() - 3400000).toISOString(),
  },
  {
    id: '4',
    role: 'user',
    content: "That makes sense. 10 minutes feels doable.",
    timestamp: new Date(Date.now() - 3300000).toISOString(),
  },
  {
    id: '5',
    role: 'assistant',
    content: "Perfect! I'll check in tomorrow after your meditation. Remember: the goal isn't to be perfect, it's to prove to yourself that you're the kind of person who moves their body daily. You've got this! 💪",
    timestamp: new Date(Date.now() - 3200000).toISOString(),
  },
];

export const categoryInfo = {
  health: {
    label: 'Health',
    emoji: '💪',
    description: 'Physical wellbeing',
  },
  mind: {
    label: 'Mind',
    emoji: '🧠',
    description: 'Mental clarity',
  },
  growth: {
    label: 'Growth',
    emoji: '🌱',
    description: 'Personal development',
  },
};
