import { UserProfile, Goal, Task, Memory, MoodType, DailyBriefing } from '../types';
import { initialProfile, initialGoals, initialTasks, initialMemories, mockSleepData, mockCalendarEvents } from './demoData';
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
  static async getMorningGreeting(profile: UserProfile, goals: Goal[], tasks: Task[], sleep = mockSleepData): Promise<string> {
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
              sleep: { durationHours: sleep.durationHours, qualityPercentage: sleep.qualityPercentage },
              calendarEvents: mockCalendarEvents.map(e => ({ title: e.title, startTime: e.startTime })),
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

    const mainGoal = goals[0]?.title || 'your UI/UX portfolio';
    return `Good morning, ${profile.name} ☀️ You got about ${sleep.durationHours} hours of sleep. You wanted to make progress on ${mainGoal} this week, so today could be a great day to continue that. How are you feeling this morning?`;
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
      const topTask = tasks.find(t => !t.completed)?.title || 'finishing the homepage design';
      return `That's completely okay. Let's keep things simple this morning. You have two important tasks today. The highest priority is ${topTask}. Would you like to start with that one or take a gentle warm up first?`;
    }

    if (msg.includes('great') || msg.includes('good') || msg.includes('ready') || msg.includes('excited')) {
      return `Love that energy! Your top target today is ${goals[0]?.title || 'your portfolio'}. I've lined up your highest impact task. Let's make today count!`;
    }

    if (msg.includes('stress') || msg.includes('overwhelmed') || msg.includes('busy')) {
      return `Breathe deeply. You don't need to finish everything today. Just focusing on 30 minutes of ${tasks[0]?.title || 'your key project'} is a huge win. Shall we lock that in?`;
    }

    return `I hear you. Let's align your morning focus to keep things calm and productive. Your priority today is ${tasks[0]?.title || 'finishing the homepage design'}. Ready whenever you are.`;
  }
}
