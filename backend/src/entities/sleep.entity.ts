import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('sleep_records')
export class SleepRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column({ type: 'date' })
  date: string;

  @Column({ type: 'float' })
  durationHours: number;

  @Column({ type: 'int' })
  qualityPercentage: number;

  @Column({ type: 'float' })
  deepSleepHours: number;

  @Column({ type: 'float' })
  lightSleepHours: number;

  @CreateDateColumn()
  createdAt: Date;
}
