import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('seating_tables')
export class SeatingTable {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'wedding_id' })
  weddingId: number;

  @Column({ name: 'table_name' })
  tableName: string;

  @Column({ default: 10 })
  capacity: number;

  @Column({ name: 'position_x', type: 'double', default: 0 })
  positionX: number;

  @Column({ name: 'position_y', type: 'double', default: 0 })
  positionY: number;

  @Column({ default: 'ROUND' })
  shape: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
