import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('guests')
export class Guest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'wedding_id' })
  weddingId: number;

  @Column({ name: 'full_name' })
  fullName: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ name: 'dietary_restrictions', nullable: true })
  dietaryRestrictions: string;

  @Column({ name: 'access_token', unique: true })
  accessToken: string;

  @Column({ name: 'group_name', nullable: true })
  groupName: string;

  @Column({ name: 'table_number', nullable: true })
  tableNumber: string;

  @Column({ name: 'plus_one_allowed', default: false })
  plusOneAllowed: boolean;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
