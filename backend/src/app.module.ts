import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './entities/user.entity';
import { Profile } from './entities/profile.entity';
import { Goal } from './entities/goal.entity';
import { Task } from './entities/task.entity';
import { Alarm } from './entities/alarm.entity';
import { Memory } from './entities/memory.entity';
import { MoodEntry } from './entities/mood.entity';
import { RoutineStep } from './entities/routine.entity';
import { MorningSession } from './entities/morning-session.entity';
import { SleepRecord } from './entities/sleep.entity';
import { CalendarEvent } from './entities/calendar.entity';

import { AiModule } from './modules/ai/ai.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const isDemo = config.get<string>('DEMO_MODE') === 'true';
        return {
          type: 'postgres',
          host: config.get<string>('DATABASE_HOST', 'localhost'),
          port: config.get<number>('DATABASE_PORT', 5432),
          username: config.get<string>('DATABASE_USER', 'postgres'),
          password: config.get<string>('DATABASE_PASSWORD', 'postgres'),
          database: config.get<string>('DATABASE_NAME', 'aura_db'),
          entities: [
            User, Profile, Goal, Task, Alarm, Memory,
            MoodEntry, RoutineStep, MorningSession,
            SleepRecord, CalendarEvent
          ],
          synchronize: true, // Auto-create tables in dev mode
          retryAttempts: isDemo ? 1 : 10,
          verboseRetryLog: false,
        };
      },
    }),
    AiModule,
  ],
})
export class AppModule {}
