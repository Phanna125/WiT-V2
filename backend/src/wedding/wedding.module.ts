import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Wedding } from '../entities/wedding.entity';
import { Guest } from '../entities/guest.entity';
import { Event } from '../entities/event.entity';
import { GuestEvent } from '../entities/guest-event.entity';
import { Rsvp } from '../entities/rsvp.entity';
import { BudgetItem } from '../entities/budget-item.entity';
import { SeatingTable } from '../entities/seating-table.entity';
import { Announcement } from '../entities/announcement.entity';
import { MediaUpload } from '../entities/media-upload.entity';
import { PaymentQrCode } from '../entities/payment-qr-code.entity';
import { AudioGuestbook } from '../entities/audio-guestbook.entity';
import { WeddingController } from './wedding.controller';
import { WeddingService } from './wedding.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Wedding,
      Guest,
      Event,
      GuestEvent,
      Rsvp,
      BudgetItem,
      SeatingTable,
      Announcement,
      MediaUpload,
      PaymentQrCode,
      AudioGuestbook,
    ]),
  ],
  controllers: [WeddingController],
  providers: [WeddingService],
  exports: [WeddingService],
})
export class WeddingModule {}
