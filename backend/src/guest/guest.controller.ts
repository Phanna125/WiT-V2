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
import { Guest } from '../entities/guest.entity';

@Controller('api/weddings/:weddingId/guests')
@UseGuards(JwtAuthGuard)
export class GuestController {
  constructor(private readonly weddingService: WeddingService) {}

  @Post()
  async create(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Body() data: Partial<Guest>,
  ) {
    data.weddingId = weddingId;
    return this.weddingService.createGuest(data);
  }

  @Get()
  async getAll(@Param('weddingId', ParseIntPipe) weddingId: number) {
    return this.weddingService.getGuestsByWedding(weddingId);
  }

  @Get(':id')
  async getOne(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.weddingService.getGuest(id);
  }

  @Put(':id')
  async update(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Guest>,
  ) {
    return this.weddingService.updateGuest(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    await this.weddingService.deleteGuest(id);
  }

  @Post(':id/events')
  async assignEvents(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { eventIds: number[] },
  ) {
    await this.weddingService.assignGuestToEvents(id, body.eventIds);
  }
}
