import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

// Entities
import { User } from './entities/user.entity';
import { Wedding } from './entities/wedding.entity';
import { Guest } from './entities/guest.entity';
import { Event } from './entities/event.entity';
import { GuestEvent } from './entities/guest-event.entity';
import { Rsvp } from './entities/rsvp.entity';
import { BudgetItem } from './entities/budget-item.entity';
import { SeatingTable } from './entities/seating-table.entity';
import { Announcement } from './entities/announcement.entity';
import { MediaUpload } from './entities/media-upload.entity';
import { PaymentQrCode } from './entities/payment-qr-code.entity';
import { AudioGuestbook } from './entities/audio-guestbook.entity';

// Modules
import { AuthModule } from './auth/auth.module';
import { WeddingModule } from './wedding/wedding.module';
import { GuestModule } from './guest/guest.module';
import { EventModule } from './event/event.module';
import { RsvpModule } from './rsvp/rsvp.module';
import { BudgetModule } from './budget/budget.module';
import { SeatingModule } from './seating/seating.module';
import { AnnouncementModule } from './announcement/announcement.module';
import { MediaModule } from './media/media.module';
import { PaymentQrModule } from './payment-qr/payment-qr.module';

@Module({
  imports: [
    // Environment config
    ConfigModule.forRoot({ isGlobal: true }),

    // TypeORM Database connection (MySQL)
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 3306),
        username: configService.get<string>('DB_USER', 'root'),
        password: configService.get<string>('DB_PASS', ''),
        database: configService.get<string>('DB_NAME', 'wedding_platform'),
        entities: [
        User,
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
      ],
      synchronize: true, // Auto-create tables in dev (disable in prod!)
      charset: 'utf8mb4',
    }),
  }),

    // Feature modules
    AuthModule,
    WeddingModule,
    GuestModule,
    EventModule,
    RsvpModule,
    BudgetModule,
    SeatingModule,
    AnnouncementModule,
    MediaModule,
    PaymentQrModule,
  ],
})
export class AppModule {}
