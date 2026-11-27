import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('alarms')
export class Alarm {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, (user) => user.alarms, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  time: string; // e.g. "07:00"

  @Column({ default: 'Morning Alarm' })
  label: string;

  @Column('simple-array')
  days: string[]; // ["Mon", "Tue", "Wed", "Thu", "Fri"]

  @Column({ default: 'Gentle Breeze' })
  sound: string;

  @Column({ type: 'int', default: 80 })
  volume: number;

  @Column({ default: true })
  vibration: boolean;

  @Column({ default: true })
  aiVoiceEnabled: boolean;

  @Column({ default: true })
  morningConversationEnabled: boolean;

  @Column({ type: 'int', default: 5 })
  snoozeDuration: number;

  @Column({ default: 'Gentle Rise' })
  wakeUpStyle: string;

  @Column({ default: true })
  enabled: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
