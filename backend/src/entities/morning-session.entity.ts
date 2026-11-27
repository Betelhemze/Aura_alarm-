import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('morning_sessions')
export class MorningSession {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, (user) => user.morningSessions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'date' })
  sessionDate: string;

  @Column({ type: 'text', nullable: true })
  summary: string;

  @Column({ type: 'json', nullable: true })
  transcriptJson: any;

  @Column({ type: 'simple-array', nullable: true })
  prioritiesEstablished: string[];

  @Column({ nullable: true })
  moodRecorded: string;

  @CreateDateColumn()
  createdAt: Date;
}
