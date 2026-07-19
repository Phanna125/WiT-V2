import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('budget_items')
export class BudgetItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'wedding_id' })
  weddingId: number;

  @Column()
  category: string;

  @Column({ nullable: true })
  description: string;

  @Column({ name: 'vendor_name', nullable: true })
  vendorName: string;

  @Column({ name: 'estimated_cost', type: 'decimal', precision: 15, scale: 2, default: 0 })
  estimatedCost: number;

  @Column({ name: 'actual_cost', type: 'decimal', precision: 15, scale: 2, default: 0 })
  actualCost: number;

  @Column({ name: 'paid_status', default: 'UNPAID' })
  paidStatus: string;

  @Column({ name: 'due_date', type: 'date', nullable: true })
  dueDate: string;

  @Column({ nullable: true })
  contributor: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
