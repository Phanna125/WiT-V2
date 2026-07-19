import { Module } from '@nestjs/common';
import { WeddingModule } from '../wedding/wedding.module';
import { PaymentQrController } from './payment-qr.controller';

@Module({
  imports: [WeddingModule],
  controllers: [PaymentQrController],
})
export class PaymentQrModule {}
