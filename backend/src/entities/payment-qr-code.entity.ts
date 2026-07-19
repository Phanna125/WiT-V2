import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('payment_qr_codes')
export class PaymentQrCode {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'wedding_id' })
  weddingId: number;

  @Column({ name: 'bank_name' })
  bankName: string;

  @Column({ name: 'account_name' })
  accountName: string;

  @Column({ name: 'account_number', nullable: true })
  accountNumber: string;

  @Column({ name: 'qr_image_url', nullable: true })
  qrImageUrl: string;

  @Column({ nullable: true })
  description: string;

  @Column({ name: 'is_primary', default: false })
  isPrimary: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
