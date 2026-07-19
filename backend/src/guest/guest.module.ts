import { Module } from '@nestjs/common';
import { WeddingModule } from '../wedding/wedding.module';
import { GuestController } from './guest.controller';

@Module({
  imports: [WeddingModule],
  controllers: [GuestController],
})
export class GuestModule {}
