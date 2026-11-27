import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, (user) => user.tasks, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: 'Today' })
  dueDate: string;

  @Column({ nullable: true })
  dueTime: string;

  @Column({ default: 'Medium' }) // High, Medium, Low
  priority: string;

  @Column({ default: 'Productivity' })
  category: string;

  @Column({ default: false })
  completed: boolean;

  @Column({ nullable: true })
  goalId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
