# Aura — Mobile AI Voice Morning Companion App

Aura is a modern, mobile-first AI-powered personal morning companion app built with **Expo (React Native + TypeScript + Expo Router)** and a **NestJS + PostgreSQL + Google Gemini AI** backend API.

Aura helps each person plan their morning around their own goals, tasks, routines, and preferences. Personal data is stored locally on the device; this version does not provide accounts or cloud sync.

---

## Key Features

1. **AI Morning Voice Companion**:
   - Audio wake-up transition to full-screen voice conversation.
   - Interactive voice states: Idle (breathing glow), Listening (`● ● ●`), Thinking (pulsing aura), Speaking (soft expanding waveform).
   - Powered by Google Gemini AI with intelligent local fallback engine.

2. **Morning Companion Experience**:
   - Dedicated wake-up and companion screens.
   - Mood quick-select buttons ("I'm great", "I'm okay", "I'm tired", "I'm stressed") or text input.

3. **Personal Memory System**:
   - Stores non-sensitive user facts (goals, targets, preferences, favorite quotes).
   - Dedicated memory bank settings screen to view, edit, delete, or toggle memory retention.

4. **Productivity Engine**:
   - **Goals**: Long-term and short-term goals with progress percentage sliders and deadlines.
   - **Tasks**: Priority matrix, categorization, due dates, completion check-offs.
   - **Morning Routine**: Guided stepper (stretch, drink water, AI voice briefing, focus review, 30-min deep work block).

5. **Insights**:
   - Personal mood history and customizable morning routine steps.
   - Sleep and calendar sections show empty states until integrations are configured.

6. **Luxury Dark Glassmorphism UI**:
   - Dark theme (`#0B0F19`), HSL accents (`#00F2FE`, `#4FACFE`, `#764BA2`), 60fps Reanimated AI visualizer orb, bottom tab bar navigation.

---

## Project Structure

```
alarm/
├── mobile/                        # Expo React Native App
│   ├── app/                       # Expo Router routes
│   │   ├── _layout.tsx            # Root layout & providers
│   │   ├── onboarding.tsx         # 7-step interactive onboarding
│   │   ├── (tabs)/                # Bottom navigation tabs
│   │   │   ├── index.tsx          # Home / Dashboard
│   │   │   ├── goals.tsx          # Goals Management
│   │   │   ├── tasks.tsx          # Task Management
│   │   │   ├── insights.tsx       # Routine & Sleep Insights
│   │   │   └── settings.tsx       # Personality, Memories & Alarms
│   │   └── (modals)/              # Full-screen experience modals
│   │       ├── companion.tsx      # Full-Screen AI Voice Companion
│   │       ├── wakeup.tsx         # Smart Wake-Up Alarm Screen
│   │       ├── memories.tsx       # Personal Memory Bank Manager
│   │       └── routine.tsx        # Guided Morning Routine Stepper
│   ├── src/
│   │   ├── components/            # Reusable UI components (AiOrb, GlassCard, etc.)
│   │   ├── context/               # Global AppContext state
│   │   ├── services/              # ApiClient, VoiceEngine (STT/TTS), initialData
│   │   └── theme/                 # HSL dark theme colors & typography
│   └── package.json
│
├── backend/                       # NestJS Backend API
│   ├── src/
│   │   ├── entities/              # TypeORM PostgreSQL entities (User, Profile, Goal, Task, etc.)
│   │   ├── modules/ai/            # Gemini 2.0 Flash AI Service & prompt engine
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── docker-compose.yml         # PostgreSQL container setup
│   ├── .env                       # Environment variables
│   └── package.json
│
└── docker-compose.yml             # Root PostgreSQL container setup
```

---

## Quick Start Guide

### Prerequisites
- Node.js >= 18
- npm >= 9
- (Optional) Docker for PostgreSQL

---

### 1. Running the Mobile Application

```bash
cd mobile

# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Run in Web browser directly
npm run web

# Run on Android / iOS simulator
npm run android
npm run ios
```

---

### 2. Running the NestJS Backend API

```bash
cd backend

# Install dependencies
npm install

# (Optional) Start PostgreSQL database with Docker
docker-compose up -d

# Start NestJS dev server (runs on http://localhost:3000)
npm run start:dev
```

---

### 3. Configuring Gemini / Vertex AI

1. Obtain a Gemini API Key from [Google AI Studio](https://aistudio.google.com/).
2. Open `backend/.env` and update:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   PORT=3000
   ```
3. Restart the NestJS server. If `GEMINI_API_KEY` is omitted or offline, Aura automatically uses its local AI engine without failing.

---

## Personal data

New installs begin with onboarding and no prefilled profile, goals, tasks, alarms, mood history, sleep records, or calendar events. Each person's data stays on their device and is not synchronized to other devices.

Use **Clear Local Data** in Settings to erase the local profile and start onboarding again. AI responses use the local fallback unless an HTTPS backend URL is configured; Gemini credentials must remain on the backend.
