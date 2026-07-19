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
import { SeatingTable } from '../entities/seating-table.entity';

@Controller('api/weddings/:weddingId/seating')
@UseGuards(JwtAuthGuard)
export class SeatingController {
  constructor(private readonly weddingService: WeddingService) {}

  @Post()
  async create(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Body() data: Partial<SeatingTable>,
  ) {
    data.weddingId = weddingId;
    return this.weddingService.createSeatingTable(data);
  }

  @Get()
  async getAll(@Param('weddingId', ParseIntPipe) weddingId: number) {
    return this.weddingService.getSeatingTables(weddingId);
  }

  @Put(':id')
  async update(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<SeatingTable>,
  ) {
    return this.weddingService.updateSeatingTable(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    await this.weddingService.deleteSeatingTable(id);
  }
}
