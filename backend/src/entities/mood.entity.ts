import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('mood_entries')
export class MoodEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, (user) => user.moods, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column() // Great, Good, Okay, Tired, Stressed, Low
  mood: string;

  @Column({ nullable: true })
  note: string;

  @Column({ nullable: true })
  voiceTranscript: string;

  @CreateDateColumn()
  createdAt: Date;
}
