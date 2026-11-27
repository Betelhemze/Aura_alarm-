import { UserProfile, Goal, Task, Alarm, Memory, RoutineStep, MoodRecord, SleepData, CalendarEvent } from '../types';

export const initialProfile: UserProfile = {
  name: 'Betelhem',
  wakeUpTime: '07:00',
  motivationStyle: 'Balanced',
  voicePersona: 'female',
  soundscape: 'rain',
  aiVoiceEnabled: true,
  morningConversationEnabled: true,
  streakDays: 8,
  lastActiveDate: new Date().toISOString().split('T')[0],
  isOnboarded: true,
};

export const initialGoals: Goal[] = [
  {
    id: 'g-1',
    title: 'Build my UI/UX portfolio',
    description: 'Design and showcase 3 core case studies for Senior UI/UX roles before September.',
    category: 'Career',
    deadline: 'September 15',
    priority: 'High',
    progress: 65,
    status: 'active',
  },
  {
    id: 'g-2',
    title: 'Learn DHIS2 development',
    description: 'Master Tracker app development and custom dashboard web apps.',
    category: 'Learning',
    deadline: 'October 30',
    priority: 'Medium',
    progress: 40,
    status: 'active',
  },
  {
    id: 'g-3',
    title: 'Improve morning productivity',
    description: 'Maintain an 8:00 AM work start time and 30-minute daily exercise.',
    category: 'Personal',
    deadline: 'Ongoing',
    priority: 'High',
    progress: 80,
    status: 'active',
  },
];

export const initialTasks: Task[] = [
  {
    id: 't-1',
    title: 'Finish homepage design',
    description: 'Finalize desktop and mobile breakpoints for the portfolio landing page.',
    dueDate: 'Today',
    dueTime: '11:00 AM',
    priority: 'High',
    category: 'Portfolio',
    completed: false,
    goalId: 'g-1',
  },
  {
    id: 't-2',
    title: 'Study DHIS2 Tracker API',
    description: 'Review API payload structures for tracked entity instances.',
    dueDate: 'Today',
    dueTime: '03:00 PM',
    priority: 'Medium',
    category: 'Learning',
    completed: false,
    goalId: 'g-2',
  },
  {
    id: 't-3',
    title: 'Review research notes',
    description: 'Consolidate user interview data into affinity mapping cards.',
    dueDate: 'Today',
    dueTime: '05:00 PM',
    priority: 'Medium',
    category: 'Research',
    completed: true,
    goalId: 'g-1',
  },
  {
    id: 't-4',
    title: 'Respond to project messages',
    description: 'Send update email to design leads.',
    dueDate: 'Today',
    dueTime: '06:00 PM',
    priority: 'Low',
    category: 'Communication',
    completed: false,
  },
];

export const initialAlarms: Alarm[] = [
  {
    id: 'a-1',
    time: '07:00 AM',
    label: 'Weekday Morning Companion',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    sound: 'Gentle Horizon',
    volume: 85,
    vibration: true,
    aiVoiceEnabled: true,
    morningConversationEnabled: true,
    snoozeDuration: 5,
    wakeUpStyle: 'Gentle Rise',
    enabled: true,
  },
  {
    id: 'a-2',
    time: '08:30 AM',
    label: 'Weekend Relaxed Wake',
    days: ['Sat', 'Sun'],
    sound: 'Calm Waves',
    volume: 70,
    vibration: true,
    aiVoiceEnabled: true,
    morningConversationEnabled: true,
    snoozeDuration: 10,
    wakeUpStyle: 'Soft Chime',
    enabled: false,
  },
];

export const initialMemories: Memory[] = [
  {
    id: 'm-1',
    memoryKey: 'Primary Target',
    memoryValue: 'Wants to finish UI/UX portfolio before September.',
    category: 'Goal',
    enabled: true,
    createdAt: '2026-08-01',
  },
  {
    id: 'm-2',
    memoryKey: 'Current Learning Focus',
    memoryValue: 'Studying DHIS2 Tracker web application architecture.',
    category: 'Goal',
    enabled: true,
    createdAt: '2026-08-10',
  },
  {
    id: 'm-3',
    memoryKey: 'Morning Preference',
    memoryValue: 'Prefers starting mornings with clear, small priority tasks rather than heavy pressure.',
    category: 'Preference',
    enabled: true,
    createdAt: '2026-08-12',
  },
  {
    id: 'm-4',
    memoryKey: 'Favorite Quote',
    memoryValue: '"Small progress is still progress."',
    category: 'Context',
    enabled: true,
    createdAt: '2026-08-15',
  },
];

export const initialRoutineSteps: RoutineStep[] = [
  { id: 'r-1', stepOrder: 1, title: 'Wake up & stretch', timeOffsetMinutes: 0, icon: 'sun', completed: true },
  { id: 'r-2', stepOrder: 2, title: 'Drink glass of water', timeOffsetMinutes: 5, icon: 'droplet', completed: true },
  { id: 'r-3', stepOrder: 3, title: 'AI Voice Briefing', timeOffsetMinutes: 10, icon: 'mic', completed: true },
  { id: 'r-4', stepOrder: 4, title: 'Review today\'s focus', timeOffsetMinutes: 20, icon: 'check-square', completed: false },
  { id: 'r-5', stepOrder: 5, title: 'Start 30-min deep work block', timeOffsetMinutes: 30, icon: 'zap', completed: false },
];

export const initialMoodHistory: MoodRecord[] = [
  { id: 'md-1', mood: 'Good', date: '2026-08-21', note: 'Felt well-rested' },
  { id: 'md-2', mood: 'Great', date: '2026-08-22', note: 'Completed portfolio wireframes' },
  { id: 'md-3', mood: 'Tired', date: '2026-08-23', note: 'Late night reading' },
  { id: 'md-4', mood: 'Good', date: '2026-08-24', note: 'Focused morning session' },
  { id: 'md-5', mood: 'Good', date: '2026-08-25', note: 'Started day smoothly' },
];

export const mockSleepData: SleepData = {
  durationHours: 7.4,
  qualityPercentage: 82,
  deepSleepHours: 2.2,
  lightSleepHours: 5.2,
};

export const mockCalendarEvents: CalendarEvent[] = [
  { id: 'c-1', title: 'Team Sync Meeting', startTime: '10:00 AM', endTime: '10:30 AM', location: 'Google Meet' },
  { id: 'c-2', title: 'UI/UX Project Review', startTime: '02:00 PM', endTime: '03:00 PM', location: 'Design Room A' },
];
