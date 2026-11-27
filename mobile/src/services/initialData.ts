import { UserProfile, Goal, Task, Alarm, Memory, RoutineStep, MoodRecord, CalendarEvent } from '../types';

export const initialProfile: UserProfile = {
  name: '',
  wakeUpTime: '07:00',
  motivationStyle: 'Balanced',
  voicePersona: 'female',
  soundscape: 'none',
  aiVoiceEnabled: true,
  morningConversationEnabled: true,
  streakDays: 0,
  lastActiveDate: '',
  isOnboarded: false,
};

export const initialGoals: Goal[] = [];
export const initialTasks: Task[] = [];
export const initialAlarms: Alarm[] = [];
export const initialMemories: Memory[] = [];
export const initialRoutineSteps: RoutineStep[] = [];
export const initialMoodHistory: MoodRecord[] = [];
export const initialCalendarEvents: CalendarEvent[] = [];
