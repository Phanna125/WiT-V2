import { Module } from '@nestjs/common';
import { WeddingModule } from '../wedding/wedding.module';
import { AnnouncementController } from './announcement.controller';

@Module({
  imports: [WeddingModule],
  controllers: [AnnouncementController],
})
export class AnnouncementModule {}
