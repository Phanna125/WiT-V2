import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('weddings')
export class Wedding {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column()
  title: string;

  @Column({ name: 'wedding_date', type: 'date', nullable: true })
  weddingDate: string;

  @Column({ nullable: true })
  venue: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'budget_cap', type: 'decimal', precision: 15, scale: 2, default: 0 })
  budgetCap: number;

  @Column({ name: 'cover_image_url', nullable: true })
  coverImageUrl: string;

  @Column({ name: 'groom_name', nullable: true })
  groomName: string;

  @Column({ name: 'bride_name', nullable: true })
  brideName: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
