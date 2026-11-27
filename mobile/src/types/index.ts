export type MotivationStyle = 'Gentle' | 'Balanced' | 'Direct' | 'Energetic';
export type VoicePersona = 'female' | 'male' | 'serene';
export type SoundscapeType = 'rain' | 'waves' | 'forest' | 'none';
export type MoodType = 'Great' | 'Good' | 'Okay' | 'Tired' | 'Stressed' | 'Low';
export type AIState = 'idle' | 'listening' | 'thinking' | 'speaking';

export interface UserProfile {
  name: string;
  wakeUpTime: string;
  motivationStyle: MotivationStyle;
  voicePersona?: VoicePersona; // 'female' (Aura - Gentle), 'male' (Atlas - Grounded), 'serene' (Calm)
  soundscape?: SoundscapeType; // 'rain', 'waves', 'forest', 'none'
  themeMode?: 'dark' | 'light';
  aiVoiceEnabled: boolean;
  morningConversationEnabled: boolean;
  streakDays: number;
  lastActiveDate: string;
  isOnboarded: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
  progress: number; // 0 - 100
  status: 'active' | 'completed' | 'paused';
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate: string;
  dueTime?: string;
  priority: 'High' | 'Medium' | 'Low';
  category: string;
  completed: boolean;
  goalId?: string;
}

export interface Alarm {
  id: string;
  time: string; // e.g. "07:00"
  label: string;
  days: string[]; // ["Mon", "Tue", "Wed", "Thu", "Fri"]
  sound: string;
  volume: number;
  vibration: boolean;
  aiVoiceEnabled: boolean;
  morningConversationEnabled: boolean;
  snoozeDuration: number;
  wakeUpStyle: string;
  enabled: boolean;
}

export interface Memory {
  id: string;
  memoryKey: string;
  memoryValue: string;
  category: 'Goal' | 'Preference' | 'Habit' | 'Context';
  enabled: boolean;
  createdAt: string;
}

export interface RoutineStep {
  id: string;
  stepOrder: number;
  title: string;
  timeOffsetMinutes: number;
  icon: string;
  completed: boolean;
}

export interface MoodRecord {
  id: string;
  mood: MoodType;
  date: string;
  note?: string;
}

export interface SleepData {
  durationHours: number;
  qualityPercentage: number;
  deepSleepHours: number;
  lightSleepHours: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  endTime?: string;
  location?: string;
}

export interface DailyBriefing {
  focus: string;
  tasks: string[];
  reminder: string;
  motivation: string;
  aiSuggestion: string;
}
