import { Module } from '@nestjs/common';
import { WeddingModule } from '../wedding/wedding.module';
import { RsvpController } from './rsvp.controller';

@Module({
  imports: [WeddingModule],
  controllers: [RsvpController],
})
export class RsvpModule {}
