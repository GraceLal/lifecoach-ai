# LifeCoach AI - Agent Memory

## Project Overview
- **Type**: AI-powered life coaching app
- **Original Stack**: React Native (Expo) with TypeScript
- **Current Stack**: HTML/CSS/JS mobile web app (due to Expo web bundling issues)
- **Philosophy**: Build → Use → Refine

## Core Loop
Plan → Act → Track → Reflect → Adapt → Repeat

## Key Features (Phase 1 MVP)
1. **Habit Engine**: CRUD, 3 categories (health/mind/growth), identity tagging, streaks
2. **AI Coach**: Chat UI, coaching responses, onboarding
3. **Dashboard**: Daily progress ring, insights, quick actions
4. **Profile**: Identity statement, statistics, settings

## Design System (Build 5 - Calm Mobile Theme)
- **Background**: #F5F5F7 (soft gray)
- **Surface**: #FFFFFF
- **Primary**: #22C55E (calm green)
- **Categories**: Health=#FEE2E2 (pink), Mind=#F3E8FF (purple), Growth=#FFEDD5 (orange)

## Data Models
```typescript
Habit: { id, name, category, identityTag, streak, completedToday, completionHistory[], createdAt }
ChatMessage: { id, role, content, timestamp }
UserProfile: { id, name, identityStatement, createdAt }
```

## Build History

### Build 1 - March 21, 2026
- **Issue**: Expo web bundling error - "Cannot use 'import.meta' outside a module"
- **Cause**: CI environment variable + hermes transform profile incompatibility
- **Solution**: Created standalone HTML/CSS/JS web app

### Build 2 - March 21, 2026
- **Status**: SUCCESS (superseded by Build 3)
- **URL**: http://localhost:3000
- **Theme**: Dark with teal accent (#00D9A5)

### Build 3 - March 21, 2026
- **Status**: SUPERSEDED by Build 4
- **Theme**: Light with purple/coral accents

### Build 4 - March 21, 2026
- **Status**: SUPERSEDED by Build 5
- **Type**: Web app (desktop-focused layout)

### Build 5 - March 21, 2026
- **Status**: SUCCESS (Current)
- **URL**: http://localhost:3000
- **Server**: `npx serve -p 3000 .`
- **Type**: Mobile app (mobile-first design, max-width 430px)
- **Font**: Inter (Google Fonts)
- **Theme**: Calm light theme with soft gray backgrounds (#F5F5F7)
- **Color Palette**:
  - Primary: #22C55E (calm green)
  - Background: #F5F5F7
  - Surface: #FFFFFF
  - Health: #EF4444 (red), Mind: #8B5CF6 (purple), Growth: #F59E0B (amber)
- **Information Architecture (4 screens)**:
  1. **Dashboard (Home)**: Calendar strip, progress ring, today's routine
  2. **Habits**: Category-based habit list (Health/Mind/Growth)
  3. **Coach**: AI chat interface with habit suggestions
  4. **Profile**: User card, stats grid, settings list
- **Navigation**: Bottom tab bar (Home | Habits | Coach | Profile)
- **Dashboard Screen**:
  - Greeting header with date
  - Calendar strip (7-day horizontal scroll)
  - Progress ring with completion percentage
  - Today's Routine list with checkboxes
- **Habits Screen**:
  - Grouped by category (Health/Mind/Growth)
  - Each habit shows: name, streak, identity tag, duration
- **Coach Screen**:
  - Chat-based UI
  - AI suggests habits based on keywords
  - Accept/Decline buttons on suggestions
  - Accepted habits auto-added to habit list
- **Profile Screen**:
  - Gradient identity card with avatar
  - Stats: Total habits, Best streak, Today's completion
  - Settings: Edit Profile, Notifications, Statistics, Export Data, Reset
- **Habit Model**:
  ```
  { id, name, category (health/mind/growth), duration, identity, 
    streak, completedToday, completionHistory[] }
  ```
- **AI Coach Triggers**:
  - "morning/routine/wake" → Morning Mindfulness (mind, 5 min)
  - "exercise/workout/fitness/health" → 10-Min Movement (health, 10 min)
  - "read/learn/study/book" → Daily Reading (growth, 15 min)
  - "sleep/rest/tired/night" → Digital Sunset (mind, 30 min)
  - "water/hydrat" → Hydration Check (health, 1 min)
  - "goal/plan/focus" → Daily Goal Review (growth, 5 min)
- **Persistence**: localStorage key `lifecoach-mobile-state`
- **FAB**: Floating action button (+) for adding new habits
- **Modal**: Bottom sheet style for adding habits
- **File**: `index.html` (single-file mobile web app)

## Prompts That Work
- "run this project" → Check package.json, install deps, start dev server
- "read this plan and start building" → Parse plan, create todo list, implement features

## Files Structure
```
/lifecoach-ai
├── index.html          # Main web app
├── MEMORY.md           # This file
├── app/                # Original Expo screens (reference)
├── components/         # Original React components (reference)
├── constants/theme.ts  # Design tokens
├── data/mockData.ts    # Sample data
├── store/              # Zustand store (reference)
└── types/              # TypeScript types (reference)
```

## Next Steps
- [x] Implement full web app with all screens
- [x] Add local storage persistence
- [x] Identity-based habit tracking
- [x] AI Coach with habit suggestions
- [ ] Consider Claude API integration for real AI coaching
- [ ] Add PWA capabilities for mobile-like experience
- [ ] Add habit completion history visualization
- [ ] Weekly/monthly progress summaries

---

## Conversation History (March 20-21, 2026)

### Session Summary
This session involved building the LifeCoach AI app from an existing Expo/React Native codebase.

### Key Decisions Made:
1. **Expo → HTML**: Abandoned Expo web build due to persistent `import.meta` bundling errors. Rewrote as standalone HTML/CSS/JS.
2. **Dark → Light Theme**: Started with dark teal theme, user provided moodboard for calm light theme.
3. **Desktop → Mobile**: User requested mobile app IA (4 screens with bottom tab bar) over desktop web layout.
4. **Final Design**: Calm green (#22C55E) primary, soft gray background, Inter font, mobile-first (430px max-width).

### User Preferences Learned:
- Prefers mobile app experience over web app
- Likes calm, gentle, minimalist UI
- Wants identity-based habit tracking
- Values AI coach that suggests habits based on conversation
- Appreciates visual feedback (progress rings, streaks, toasts)

### Files Modified This Session:
- `index.html` - Complete rewrite (5 iterations)
- `MEMORY.md` - Created and updated throughout
- `metro.config.js` - Created during Expo troubleshooting
- `app.json` - Modified during Expo troubleshooting

### How to Resume:
1. Run `npx serve -p 3000 .` in `/Users/gracelal/lifecoach-ai`
2. Open http://localhost:3000
3. App persists data in localStorage key `lifecoach-mobile-state`

### Related Transcript:
[LifeCoach AI Build Session](ac485c80-f678-49dc-afd6-cd447532c3ff)
