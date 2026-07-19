import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('audio_guestbook')
export class AudioGuestbook {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'wedding_id' })
  weddingId: number;

  @Column({ name: 'guest_id', nullable: true })
  guestId: number;

  @Column({ name: 'guest_name', nullable: true })
  guestName: string;

  @Column({ name: 'file_url' })
  fileUrl: string;

  @Column({ name: 'duration_seconds', default: 0 })
  durationSeconds: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
