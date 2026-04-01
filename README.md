# LifeCoach AI

A beautiful React Native (Expo) prototype for an AI-powered life coaching app focused on habit building and identity-based personal development.

## Features

- **Dashboard**: Daily progress overview with circular progress ring, streak tracking, and AI insights
- **Habits**: Categorized habit tracking (Health, Mind, Growth) with identity tags and streak counters
- **AI Coach**: Chat interface with mock AI responses for motivation and guidance
- **Profile**: Identity statement editor, statistics, and settings

## Tech Stack

- **Framework**: React Native with Expo (managed workflow)
- **Navigation**: Expo Router (file-based routing)
- **State Management**: Zustand with AsyncStorage persistence
- **Icons**: @expo/vector-icons (Ionicons)
- **Animations**: React Native Animated API
- **Haptics**: expo-haptics for tactile feedback

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator, or Expo Go app on your phone

### Installation

1. Navigate to the project directory:
   ```bash
   cd lifecoach-ai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Run on your preferred platform:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan the QR code with Expo Go app on your phone

## Project Structure

```
lifecoach-ai/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Tab navigation layout
│   ├── index.tsx           # Dashboard/Today screen
│   ├── habits.tsx          # Habits management
│   ├── coach.tsx           # AI Coach chat
│   └── profile.tsx         # User profile & settings
├── components/             # Reusable UI components
│   ├── AnimatedView.tsx    # Animation wrappers
│   ├── ChatBubble.tsx      # Chat message bubble
│   ├── HabitCard.tsx       # Habit list item
│   ├── ProgressRing.tsx    # Circular progress
│   ├── QuickAction.tsx     # Action button cards
│   └── StreakBadge.tsx     # Streak display
├── constants/
│   └── theme.ts            # Colors, typography, spacing
├── data/
│   └── mockData.ts         # Sample data for prototype
├── store/
│   └── useAppStore.ts      # Zustand state management
└── types/
    └── index.ts            # TypeScript interfaces
```

## Design System

### Colors

- **Background**: Dark theme (#0D0D0D, #1A1A1A)
- **Primary**: Vibrant teal (#00D9A5)
- **Secondary**: Warm coral (#FF6B6B)
- **Categories**: 
  - Health: #FF6B6B
  - Mind: #7B68EE
  - Growth: #FFD93D

### Core Concepts

This app is built around **identity-based habit building**:

1. **Identity First**: Users define who they want to become
2. **Habits as Votes**: Each habit completion is a "vote" for that identity
3. **Streaks**: Visual reinforcement of consistency
4. **AI Coaching**: Contextual motivation and guidance

## Next Steps (Phase 2+)

To evolve this prototype into a full app:

1. **Backend Integration**
   - Set up Supabase for auth and database
   - Implement Claude API for real AI coaching

2. **Enhanced Features**
   - Push notifications for habit reminders
   - Routine scheduling (morning/evening routines)
   - Calendar integration
   - Health data sync (Apple Health / Google Fit)

3. **Analytics**
   - Detailed habit completion trends
   - Streak history visualization
   - AI-generated weekly summaries

## License

MIT
# lifecoach-ai
