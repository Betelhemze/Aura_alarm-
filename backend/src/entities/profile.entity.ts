import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('profiles')
export class Profile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @OneToOne(() => User, (user) => user.profile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ default: 'Betelhem' })
  name: string;

  @Column({ default: '07:00' })
  wakeUpTime: string;

  @Column({ default: 'Balanced' }) // Gentle, Balanced, Direct, Energetic
  motivationStyle: string;

  @Column({ default: 'female' }) // female, male, serene
  voicePersona: string;

  @Column({ default: 'rain' }) // rain, waves, forest, none
  soundscape: string;

  @Column({ default: 'dark' }) // dark, light
  themeMode: string;

  @Column({ default: true })
  aiVoiceEnabled: boolean;

  @Column({ default: true })
  morningConversationEnabled: boolean;

  @Column({ default: 8 })
  streakDays: number;

  @Column({ type: 'date', nullable: true })
  lastActiveDate: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
