import { UserProfile, Goal, Task, SleepData } from '../types';
import Constants from 'expo-constants';

const apiUrl = Constants.expoConfig?.extra?.apiUrl;
const configuredBackendUrl = typeof apiUrl === 'string' ? apiUrl.trim().replace(/\/+$/, '') : '';

function getBackendUrl(): string | null {
  if (!configuredBackendUrl) return null;

  try {
    const url = new URL(configuredBackendUrl);
    if (url.protocol !== 'https:' && !(__DEV__ && url.protocol === 'http:')) {
      console.warn('EXPO_PUBLIC_API_URL must use HTTPS outside development.');
      return null;
    }
    return configuredBackendUrl;
  } catch (error) {
    console.warn('EXPO_PUBLIC_API_URL is not a valid URL.', error);
    return null;
  }
}

export class ApiClient {
  /**
   * Fetch morning greeting from NestJS backend AI service (or dynamic local fallback)
   */
  static async getMorningGreeting(profile: UserProfile, goals: Goal[], tasks: Task[], sleep?: SleepData): Promise<string> {
    const backendUrl = getBackendUrl();
    if (backendUrl) {
      try {
        const response = await fetch(`${backendUrl}/ai/greeting`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            context: {
              name: profile.name,
              wakeUpTime: profile.wakeUpTime,
              motivationStyle: profile.motivationStyle,
              streakDays: profile.streakDays,
              goals: goals.map(g => ({ title: g.title, category: g.category, progress: g.progress })),
              tasks: tasks.map(t => ({ title: t.title, priority: t.priority, completed: t.completed })),
              sleep: sleep ? { durationHours: sleep.durationHours, qualityPercentage: sleep.qualityPercentage } : undefined,
            },
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.greeting) return data.greeting;
        } else {
          console.warn(`Morning greeting request failed with HTTP ${response.status}.`);
        }
      } catch (error) {
        console.warn('Morning greeting request failed; using local AI fallback.', error);
      }
    }

    const sleepNote = sleep
      ? `You got about ${sleep.durationHours} hours of sleep.`
      : 'I do not have sleep information yet.';
    const focusNote = goals[0]
      ? `Your current focus is ${goals[0].title}.`
      : 'Add a goal or task if you would like help planning your day.';
    return `Good morning, ${profile.name}. ${sleepNote} ${focusNote} How are you feeling this morning?`;
  }

  /**
   * Send user voice transcript message to AI backend and get response
   */
  static async sendChatMessage(
    history: { role: 'user' | 'assistant'; content: string }[],
    message: string,
    profile: UserProfile,
    goals: Goal[],
    tasks: Task[]
  ): Promise<string> {
    const backendUrl = getBackendUrl();
    if (backendUrl) {
      try {
        const response = await fetch(`${backendUrl}/ai/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            history,
            message,
            context: {
              name: profile.name,
              motivationStyle: profile.motivationStyle,
              goals: goals.map(g => ({ title: g.title, category: g.category, progress: g.progress })),
              tasks: tasks.filter(t => !t.completed).map(t => ({ title: t.title, priority: t.priority })),
            },
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.response) return data.response;
        } else {
          console.warn(`Chat request failed with HTTP ${response.status}.`);
        }
      } catch (error) {
        console.warn('Chat request failed; using local AI fallback.', error);
      }
    }

    const msg = message.toLowerCase();
    if (msg.includes('tired') || msg.includes('exhausted') || msg.includes('sleepy')) {
      const topTask = tasks.find(t => !t.completed)?.title;
      return topTask
        ? `That's completely okay. Let's keep things simple. Your next task is ${topTask}. Would you like to start with that or take a gentle warm up first?`
        : "That's completely okay. Let's keep things simple. What is one small thing you would like to do today?";
    }

    if (msg.includes('great') || msg.includes('good') || msg.includes('ready') || msg.includes('excited')) {
      return goals[0]
        ? `Love that energy! Your current goal is ${goals[0].title}. What small step would you like to take today?`
        : "Love that energy! What would you like to focus on today?";
    }

    if (msg.includes('stress') || msg.includes('overwhelmed') || msg.includes('busy')) {
      const nextTask = tasks.find(t => !t.completed)?.title;
      return nextTask
        ? `Breathe deeply. You don't need to finish everything today. You could start with ${nextTask}.`
        : "Breathe deeply. You don't need to finish everything today. What is one manageable next step?";
    }

    const nextTask = tasks.find(t => !t.completed)?.title;
    return nextTask
      ? `I hear you. Let's keep your morning calm and productive. Your next task is ${nextTask}.`
      : "I hear you. Tell me what you would like to focus on, and we can make a manageable plan.";
  }
}
