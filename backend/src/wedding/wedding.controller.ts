import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { WeddingService } from './wedding.service';
import { Wedding } from '../entities/wedding.entity';

@Controller('api/weddings')
@UseGuards(JwtAuthGuard)
export class WeddingController {
  constructor(private readonly weddingService: WeddingService) {}

  @Post()
  async create(@Request() req: any, @Body() data: Partial<Wedding>) {
    data.userId = req.user.id;
    return this.weddingService.createWedding(data);
  }

  @Get()
  async getMyWeddings(@Request() req: any) {
    return this.weddingService.getWeddingsByUser(req.user.id);
  }

  @Get(':id')
  async getWedding(@Param('id', ParseIntPipe) id: number) {
    return this.weddingService.getWedding(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Wedding>,
  ) {
    return this.weddingService.updateWedding(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.weddingService.deleteWedding(id);
  }

  @Get(':id/stats')
  async getStats(@Param('id', ParseIntPipe) id: number) {
    return this.weddingService.getDashboardStats(id);
  }
}
