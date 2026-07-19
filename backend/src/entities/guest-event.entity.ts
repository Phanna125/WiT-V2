import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Unique,
} from 'typeorm';

@Entity('guest_events')
@Unique(['guestId', 'eventId'])
export class GuestEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'guest_id' })
  guestId: number;

  @Column({ name: 'event_id' })
  eventId: number;
}
