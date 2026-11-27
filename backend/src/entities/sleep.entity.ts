import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('sleep_records')
export class SleepRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column({ type: 'date' })
  date: string;

  @Column({ type: 'float', default: 7.4 })
  durationHours: number;

  @Column({ type: 'int', default: 82 })
  qualityPercentage: number;

  @Column({ type: 'float', default: 2.1 })
  deepSleepHours: number;

  @Column({ type: 'float', default: 5.3 })
  lightSleepHours: number;

  @CreateDateColumn()
  createdAt: Date;
}
