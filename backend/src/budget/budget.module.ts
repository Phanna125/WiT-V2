import { Module } from '@nestjs/common';
import { WeddingModule } from '../wedding/wedding.module';
import { BudgetController } from './budget.controller';

@Module({
  imports: [WeddingModule],
  controllers: [BudgetController],
})
export class BudgetModule {}
