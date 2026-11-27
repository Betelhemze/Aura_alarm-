import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, Goal, Task, Alarm, Memory, RoutineStep, MoodRecord, SleepData, CalendarEvent, MoodType, AIState, DailyBriefing } from '../types';
import { initialProfile, initialGoals, initialTasks, initialAlarms, initialMemories, initialRoutineSteps, initialMoodHistory, initialCalendarEvents } from '../services/initialData';

import { setGlobalTheme, getThemeColors } from '../theme/colors';

interface AppContextType {
  profile: UserProfile;
  goals: Goal[];
  tasks: Task[];
  alarms: Alarm[];
  memories: Memory[];
  routineSteps: RoutineStep[];
  moodHistory: MoodRecord[];
  sleepData: SleepData | null;
  calendarEvents: CalendarEvent[];
  currentMood: MoodType | null;
  isHydrated: boolean;
  aiState: AIState;
  activeAlarmTriggered: boolean;
  themeMode: 'dark' | 'light';
  colors: ReturnType<typeof getThemeColors>;
  
  // Actions
  updateProfile: (updated: Partial<UserProfile>) => void;
  toggleTheme: () => void;
  addGoal: (goal: Omit<Goal, 'id'>) => void;
  updateGoal: (id: string, updated: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;

  addTask: (task: Omit<Task, 'id'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;

  addAlarm: (alarm: Omit<Alarm, 'id'>) => void;
  toggleAlarm: (id: string) => void;
  deleteAlarm: (id: string) => void;

  addMemory: (key: string, value: string, category?: Memory['category']) => void;
  updateMemory: (id: string, updated: Partial<Memory>) => void;
  deleteMemory: (id: string) => void;

  toggleRoutineStep: (id: string) => void;
  addRoutineStep: (step: Omit<RoutineStep, 'id'>) => void;
  deleteRoutineStep: (id: string) => void;
  recordMood: (mood: MoodType, note?: string) => void;
  
  setAiState: (state: AIState) => void;
  triggerAlarmModal: (triggered: boolean) => void;
  resetUserData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [alarms, setAlarms] = useState<Alarm[]>(initialAlarms);
  const [memories, setMemories] = useState<Memory[]>(initialMemories);
  const [routineSteps, setRoutineSteps] = useState<RoutineStep[]>(initialRoutineSteps);
  const [moodHistory, setMoodHistory] = useState<MoodRecord[]>(initialMoodHistory);
  const [sleepData] = useState<SleepData | null>(null);
  const [calendarEvents] = useState<CalendarEvent[]>(initialCalendarEvents);
  const [currentMood, setCurrentMood] = useState<MoodType | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [aiState, setAiState] = useState<AIState>('idle');
  const [activeAlarmTriggered, setActiveAlarmTriggered] = useState<boolean>(false);

  const themeMode = profile.themeMode || 'dark';
  const themeColors = getThemeColors(themeMode);

  // Sync global theme colors
  useEffect(() => {
    setGlobalTheme(themeMode);
  }, [themeMode]);

  // Load state from local storage on launch
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const savedProfile = await AsyncStorage.getItem('@aura_profile');
        const savedGoals = await AsyncStorage.getItem('@aura_goals');
        const savedTasks = await AsyncStorage.getItem('@aura_tasks');
        const savedAlarms = await AsyncStorage.getItem('@aura_alarms');
        const savedMemories = await AsyncStorage.getItem('@aura_memories');
        const savedRoutineSteps = await AsyncStorage.getItem('@aura_routine_steps');
        const savedMoodHistory = await AsyncStorage.getItem('@aura_mood_history');
        const savedCurrentMood = await AsyncStorage.getItem('@aura_current_mood');

        if (savedProfile) {
          const parsed = JSON.parse(savedProfile);
          setProfile(parsed);
          if (parsed.themeMode) setGlobalTheme(parsed.themeMode);
        }
        if (savedGoals) setGoals(JSON.parse(savedGoals));
        if (savedTasks) setTasks(JSON.parse(savedTasks));
        if (savedAlarms) setAlarms(JSON.parse(savedAlarms));
        if (savedMemories) setMemories(JSON.parse(savedMemories));
        if (savedRoutineSteps) setRoutineSteps(JSON.parse(savedRoutineSteps));
        if (savedMoodHistory) setMoodHistory(JSON.parse(savedMoodHistory));
        if (savedCurrentMood) setCurrentMood(JSON.parse(savedCurrentMood));
      } catch (e) {
        console.warn('Failed to load state from AsyncStorage', e);
      } finally {
        if (active) setIsHydrated(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const saveState = async (key: string, value: any) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`Error saving ${key}:`, e);
    }
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    const next = { ...profile, ...updated };
    if (updated.themeMode) setGlobalTheme(updated.themeMode);
    setProfile(next);
    saveState('@aura_profile', next);
  };

  const toggleTheme = () => {
    const nextMode = themeMode === 'dark' ? 'light' : 'dark';
    updateProfile({ themeMode: nextMode });
  };

  const addGoal = (newGoal: Omit<Goal, 'id'>) => {
    const item: Goal = { ...newGoal, id: `g-${Date.now()}` };
    const next = [item, ...goals];
    setGoals(next);
    saveState('@aura_goals', next);
  };

  const updateGoal = (id: string, updated: Partial<Goal>) => {
    const next = goals.map(g => (g.id === id ? { ...g, ...updated } : g));
    setGoals(next);
    saveState('@aura_goals', next);
  };

  const deleteGoal = (id: string) => {
    const next = goals.filter(g => g.id !== id);
    setGoals(next);
    saveState('@aura_goals', next);
  };

  const addTask = (newTask: Omit<Task, 'id'>) => {
    const item: Task = { ...newTask, id: `t-${Date.now()}` };
    const next = [item, ...tasks];
    setTasks(next);
    saveState('@aura_tasks', next);
  };

  const toggleTask = (id: string) => {
    const next = tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t));
    setTasks(next);
    saveState('@aura_tasks', next);
  };

  const deleteTask = (id: string) => {
    const next = tasks.filter(t => t.id !== id);
    setTasks(next);
    saveState('@aura_tasks', next);
  };

  const addAlarm = (newAlarm: Omit<Alarm, 'id'>) => {
    const item: Alarm = { ...newAlarm, id: `a-${Date.now()}` };
    const next = [item, ...alarms];
    setAlarms(next);
    saveState('@aura_alarms', next);
  };

  const toggleAlarm = (id: string) => {
    const next = alarms.map(a => (a.id === id ? { ...a, enabled: !a.enabled } : a));
    setAlarms(next);
    saveState('@aura_alarms', next);
  };

  const deleteAlarm = (id: string) => {
    const next = alarms.filter(a => a.id !== id);
    setAlarms(next);
    saveState('@aura_alarms', next);
  };

  const addMemory = (memoryKey: string, memoryValue: string, category: Memory['category'] = 'Preference') => {
    const item: Memory = {
      id: `m-${Date.now()}`,
      memoryKey,
      memoryValue,
      category,
      enabled: true,
      createdAt: new Date().toISOString().split('T')[0],
    };
    const next = [item, ...memories];
    setMemories(next);
    saveState('@aura_memories', next);
  };

  const updateMemory = (id: string, updated: Partial<Memory>) => {
    const next = memories.map(m => (m.id === id ? { ...m, ...updated } : m));
    setMemories(next);
    saveState('@aura_memories', next);
  };

  const deleteMemory = (id: string) => {
    const next = memories.filter(m => m.id !== id);
    setMemories(next);
    saveState('@aura_memories', next);
  };

  const toggleRoutineStep = (id: string) => {
    const next = routineSteps.map(s => (s.id === id ? { ...s, completed: !s.completed } : s));
    setRoutineSteps(next);
    saveState('@aura_routine_steps', next);
  };

  const addRoutineStep = (step: Omit<RoutineStep, 'id'>) => {
    const item: RoutineStep = { ...step, id: `r-${Date.now()}` };
    const next = [...routineSteps, item].sort((a, b) => a.stepOrder - b.stepOrder);
    setRoutineSteps(next);
    saveState('@aura_routine_steps', next);
  };

  const deleteRoutineStep = (id: string) => {
    const next = routineSteps
      .filter(step => step.id !== id)
      .map((step, index) => ({ ...step, stepOrder: index + 1 }));
    setRoutineSteps(next);
    saveState('@aura_routine_steps', next);
  };

  const recordMood = (mood: MoodType, note?: string) => {
    setCurrentMood(mood);
    const item: MoodRecord = {
      id: `md-${Date.now()}`,
      mood,
      date: new Date().toISOString().split('T')[0],
      note,
    };
    const nextHistory = [item, ...moodHistory];
    setMoodHistory(nextHistory);
    saveState('@aura_current_mood', mood);
    saveState('@aura_mood_history', nextHistory);
  };

  const resetUserData = () => {
    setProfile(initialProfile);
    setGoals(initialGoals);
    setTasks(initialTasks);
    setAlarms(initialAlarms);
    setMemories(initialMemories);
    setRoutineSteps(initialRoutineSteps);
    setMoodHistory(initialMoodHistory);
    setCurrentMood(null);
    AsyncStorage.multiRemove([
      '@aura_profile',
      '@aura_goals',
      '@aura_tasks',
      '@aura_alarms',
      '@aura_memories',
      '@aura_routine_steps',
      '@aura_mood_history',
      '@aura_current_mood',
    ]).catch((error) => {
      console.warn('Failed to clear local Aura data.', error);
    });
  };

  return (
    <AppContext.Provider
      value={{
        profile,
        goals,
        tasks,
        alarms,
        memories,
        routineSteps,
        moodHistory,
        sleepData,
        calendarEvents,
        currentMood,
        isHydrated,
        aiState,
        activeAlarmTriggered,
        themeMode,
        colors: themeColors,
        toggleTheme,
        updateProfile,
        addGoal,
        updateGoal,
        deleteGoal,
        addTask,
        toggleTask,
        deleteTask,
        addAlarm,
        toggleAlarm,
        deleteAlarm,
        addMemory,
        updateMemory,
        deleteMemory,
        toggleRoutineStep,
        addRoutineStep,
        deleteRoutineStep,
        recordMood,
        setAiState,
        triggerAlarmModal: setActiveAlarmTriggered,
        resetUserData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
