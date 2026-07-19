import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Unique,
} from 'typeorm';

@Entity('rsvps')
@Unique(['guestId', 'eventId'])
export class Rsvp {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'guest_id' })
  guestId: number;

  @Column({ name: 'event_id' })
  eventId: number;

  @Column({ default: 'PENDING' })
  status: string;

  @Column({ name: 'plus_one_count', default: 0 })
  plusOneCount: number;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ name: 'responded_at', type: 'datetime', nullable: true })
  respondedAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
