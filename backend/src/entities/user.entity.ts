import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, OneToMany } from 'typeorm';
import { Profile } from '../entities/profile.entity';
import { Goal } from '../entities/goal.entity';
import { Task } from '../entities/task.entity';
import { Alarm } from '../entities/alarm.entity';
import { Memory } from '../entities/memory.entity';
import { MoodEntry } from '../entities/mood.entity';
import { RoutineStep } from '../entities/routine.entity';
import { MorningSession } from '../entities/morning-session.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  password: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToOne(() => Profile, (profile) => profile.user, { cascade: true })
  profile: Profile;

  @OneToMany(() => Goal, (goal) => goal.user)
  goals: Goal[];

  @OneToMany(() => Task, (task) => task.user)
  tasks: Task[];

  @OneToMany(() => Alarm, (alarm) => alarm.user)
  alarms: Alarm[];

  @OneToMany(() => Memory, (memory) => memory.user)
  memories: Memory[];

  @OneToMany(() => MoodEntry, (mood) => mood.user)
  moods: MoodEntry[];

  @OneToMany(() => RoutineStep, (step) => step.user)
  routineSteps: RoutineStep[];

  @OneToMany(() => MorningSession, (session) => session.user)
  morningSessions: MorningSession[];
}
