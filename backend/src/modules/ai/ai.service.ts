import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface UserContext {
  name: string;
  wakeUpTime: string;
  motivationStyle: string; // Gentle, Balanced, Direct, Energetic
  streakDays: number;
  goals: { title: string; category: string; progress: number; deadline?: string }[];
  tasks: { title: string; priority: string; completed: boolean }[];
  memories: { memoryKey: string; memoryValue: string }[];
  mood?: string;
  sleep?: { durationHours: number; qualityPercentage: number };
  calendarEvents?: { title: string; startTime: string }[];
}

export interface ConversationTurn {
  role: 'user' | 'assistant';
  content: string;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private apiKey: string;

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.get<string>('GEMINI_API_KEY') || '';
  }

  /**
   * Build structured prompt context from user data
   */
  private buildSystemPrompt(context: UserContext): string {
    const goalsList = context.goals?.map(g => `- ${g.title} (${g.progress}% done)`).join('\n') || 'None recorded';
    const tasksList = context.tasks?.filter(t => !t.completed).map(t => `- [${t.priority}] ${t.title}`).join('\n') || 'No pending tasks';
    const memoryList = context.memories?.map(m => `- ${m.memoryKey}: ${m.memoryValue}`).join('\n') || 'No stored memories';
    const eventsList = context.calendarEvents?.map(e => `- ${e.startTime}: ${e.title}`).join('\n') || 'No events today';
    const sleepInfo = context.sleep ? `${context.sleep.durationHours} hours (Quality: ${context.sleep.qualityPercentage}%)` : 'No sleep data available';

    return `You are "Aura", a warm, intelligent, calm, and motivating AI morning companion.
Your user's name is ${context.name}.
Motivation tone preference: ${context.motivationStyle || 'Balanced'}.
Current streak: ${context.streakDays} consecutive mornings.

USER CONTEXT:
Sleep: ${sleepInfo}
Current Mood: ${context.mood || 'Not specified yet'}

ACTIVE GOALS:
${goalsList}

TODAY'S PENDING TASKS:
${tasksList}

USER MEMORIES & PREFERENCES:
${memoryList}

TODAY'S CALENDAR:
${eventsList}

BEHAVIOR RULES:
1. Speak warmly, personal, concise (2-4 sentences max per response).
2. Never act like a generic robotic chatbot or give cliché artificial hype.
3. Tailor tone to the user's mood (if tired/stressed, keep it gentle & light; if energetic/great, keep it inspiring & direct).
4. Reference their actual goals and tasks when helpful.
5. End morning greetings with a light question to encourage natural conversation.`;
  }

  /**
   * Generate initial morning wake-up greeting
   */
  async generateMorningGreeting(context: UserContext): Promise<string> {
    const systemPrompt = this.buildSystemPrompt(context);
    const sleepInstruction = context.sleep
      ? `Mention their sleep (${context.sleep.durationHours}h) and gently ask how they are feeling today.`
      : 'Do not assume sleep data; gently ask how they are feeling today.';
    const userPrompt = `Generate a warm, concise morning greeting for ${context.name}. ${sleepInstruction}`;

    try {
      if (this.apiKey && this.apiKey !== 'your_gemini_api_key_here') {
        const { GoogleGenerativeAI } = await import('@google/generative-ai');
        const genAI = new GoogleGenerativeAI(this.apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const result = await model.generateContent(`${systemPrompt}\n\nTask: ${userPrompt}`);
        const text = result.response.text();
        if (text) return text.trim();
      }
    } catch (err) {
      this.logger.warn(`Gemini API call failed, using dynamic local fallback: ${err.message}`);
    }

    // Dynamic intelligent fallback matching prompt specifications
    const sleepNote = context.sleep ? `You got about ${context.sleep.durationHours} hours of sleep.` : '';
    const focusNote = context.goals?.[0]?.title
      ? `Your current focus is ${context.goals[0].title}.`
      : 'What would you like to focus on today?';
    return `Good morning, ${context.name}. ${sleepNote} ${focusNote} How are you feeling this morning?`;
  }

  /**
   * Continue morning voice conversation turn
   */
  async continueConversation(history: ConversationTurn[], userMessage: string, context: UserContext): Promise<string> {
    const systemPrompt = this.buildSystemPrompt(context);
    
    try {
      if (this.apiKey && this.apiKey !== 'your_gemini_api_key_here') {
        const { GoogleGenerativeAI } = await import('@google/generative-ai');
        const genAI = new GoogleGenerativeAI(this.apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash', systemInstruction: systemPrompt });
        const result = await model.generateContent(userMessage);
        const text = result.response.text();
        if (text) return text.trim();
      }
    } catch (err) {
      this.logger.warn(`Gemini API turn error, using smart fallback: ${err.message}`);
    }

    // Smart context-aware fallback
    const msg = userMessage.toLowerCase();
    if (msg.includes('tired') || msg.includes('exhausted') || msg.includes('sleepy')) {
      const topTask = context.tasks?.find(task => !task.completed)?.title;
      return topTask
        ? `That's completely okay. Let's keep things simple. Your next task is ${topTask}. Would you like to take a small step or take it slow first?`
        : "That's completely okay. What is one small thing you would like to do today?";
    }
    if (msg.includes('great') || msg.includes('good') || msg.includes('ready') || msg.includes('excited')) {
      const goal = context.goals?.[0]?.title;
      return goal
        ? `Awesome energy! Let's build on that momentum. Your current focus is ${goal}. What small step would you like to take?`
        : "Awesome energy! What would you like to focus on today?";
    }
    return `I hear you. Let's make today manageable and aligned with your goals. I'll summarize your morning focus so you can kick things off seamlessly whenever you're ready.`;
  }

  /**
   * Generate personalized daily briefing JSON
   */
  async generateDailyBriefing(context: UserContext): Promise<{
    focus: string;
    tasks: string[];
    reminder: string;
    motivation: string;
    aiSuggestion: string;
  }> {
    const topGoal = context.goals?.[0]?.title || 'Choose a focus for today';
    const pendingTasks = context.tasks?.filter(task => !task.completed).slice(0, 3).map(task => task.title) || [];
    const meeting = context.calendarEvents?.[0]?.title
      ? `Don't forget your ${context.calendarEvents[0].title} at ${context.calendarEvents[0].startTime}.`
      : 'No calendar events are available.';

    return {
      focus: topGoal,
      tasks: pendingTasks,
      reminder: meeting,
      motivation: 'Choose one manageable next step.',
      aiSuggestion: pendingTasks.length
        ? `Start with ${pendingTasks[0]}.`
        : 'Add a task to get a personalized suggestion.',
    };
  }
}
