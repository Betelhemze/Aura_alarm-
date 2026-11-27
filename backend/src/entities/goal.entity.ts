import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('goals')
export class Goal {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, (user) => user.goals, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: 'Career' }) // Career, Personal, Health, Learning
  category: string;

  @Column({ nullable: true })
  deadline: string;

  @Column({ default: 'High' }) // High, Medium, Low
  priority: string;

  @Column({ type: 'int', default: 0 })
  progress: number;

  @Column({ default: 'active' }) // active, completed, paused
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
