import { Module } from '@nestjs/common';
import { WeddingModule } from '../wedding/wedding.module';
import { SeatingController } from './seating.controller';

@Module({
  imports: [WeddingModule],
  controllers: [SeatingController],
})
export class SeatingModule {}
