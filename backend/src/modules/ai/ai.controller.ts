import { Controller, Post, Body } from '@nestjs/common';
import { AiService, UserContext, ConversationTurn } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('greeting')
  async getMorningGreeting(@Body() body: { context: UserContext }) {
    const greeting = await this.aiService.generateMorningGreeting(body.context);
    return { greeting };
  }

  @Post('chat')
  async chat(
    @Body() body: { history: ConversationTurn[]; message: string; context: UserContext }
  ) {
    const response = await this.aiService.continueConversation(
      body.history || [],
      body.message,
      body.context
    );
    return { response };
  }

  @Post('briefing')
  async getBriefing(@Body() body: { context: UserContext }) {
    const briefing = await this.aiService.generateDailyBriefing(body.context);
    return briefing;
  }
}
