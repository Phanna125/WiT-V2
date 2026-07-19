import { Module } from '@nestjs/common';
import { WeddingModule } from '../wedding/wedding.module';
import { EventController } from './event.controller';

@Module({
  imports: [WeddingModule],
  controllers: [EventController],
})
export class EventModule {}
