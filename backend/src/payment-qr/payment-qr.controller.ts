import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { WeddingService } from '../wedding/wedding.service';
import { PaymentQrCode } from '../entities/payment-qr-code.entity';

@Controller('api/weddings/:weddingId/payment-qr')
@UseGuards(JwtAuthGuard)
export class PaymentQrController {
  constructor(private readonly weddingService: WeddingService) {}

  @Post()
  async create(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Body() data: Partial<PaymentQrCode>,
  ) {
    data.weddingId = weddingId;
    return this.weddingService.createPaymentQrCode(data);
  }

  @Get()
  async getAll(@Param('weddingId', ParseIntPipe) weddingId: number) {
    return this.weddingService.getPaymentQrCodes(weddingId);
  }

  @Put(':id')
  async update(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<PaymentQrCode>,
  ) {
    return this.weddingService.updatePaymentQrCode(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    await this.weddingService.deletePaymentQrCode(id);
  }
}
