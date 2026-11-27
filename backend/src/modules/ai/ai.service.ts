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
    const sleepInfo = context.sleep ? `${context.sleep.durationHours} hours (Quality: ${context.sleep.qualityPercentage}%)` : '7.4 hours';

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
    const userPrompt = `Generate a warm, concise morning wake-up greeting for ${context.name}. Mention their sleep (${context.sleep?.durationHours || 7.4}h) and gently ask how they are feeling today.`;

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
    const mainGoal = context.goals?.[0]?.title || 'your UI/UX portfolio';
    return `Good morning, ${context.name} ☀️ You got about ${context.sleep?.durationHours || 7.4} hours of sleep. You wanted to make progress on ${mainGoal} this week, so today could be a great day to continue that. How are you feeling this morning?`;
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
      const topTask = context.tasks?.[0]?.title || 'finishing the homepage design';
      return `That's completely okay. Let's keep things simple this morning. You have a key task today: ${topTask}. Would you like to tackle a small 15-minute step or take it slow first?`;
    }
    if (msg.includes('great') || msg.includes('good') || msg.includes('ready') || msg.includes('excited')) {
      return `Awesome energy! Let's build on that momentum. Your main focus today is ${context.goals?.[0]?.title || 'building your portfolio'}. I've set up your top priority task. Ready to make today count?`;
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
    const topGoal = context.goals?.[0]?.title || 'Finish UI/UX portfolio';
    const pendingTasks = context.tasks?.slice(0, 3).map(t => t.title) || [
      'Finish homepage design',
      'Review research notes',
      'Respond to project messages'
    ];
    const meeting = context.calendarEvents?.[0]?.title
      ? `Don't forget your ${context.calendarEvents[0].title} at ${context.calendarEvents[0].startTime}.`
      : 'Don\'t forget your project review meeting at 2:00 PM.';

    return {
      focus: `${topGoal} homepage`,
      tasks: pendingTasks,
      reminder: meeting,
      motivation: 'Small progress is still progress.',
      aiSuggestion: 'Let\'s start with 30 minutes of focused work on your highest priority task.',
    };
  }
}
