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
import { BudgetItem } from '../entities/budget-item.entity';

@Controller('api/weddings/:weddingId/budget')
@UseGuards(JwtAuthGuard)
export class BudgetController {
  constructor(private readonly weddingService: WeddingService) {}

  @Post()
  async create(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Body() data: Partial<BudgetItem>,
  ) {
    data.weddingId = weddingId;
    return this.weddingService.createBudgetItem(data);
  }

  @Get()
  async getAll(@Param('weddingId', ParseIntPipe) weddingId: number) {
    return this.weddingService.getBudgetItems(weddingId);
  }

  @Put(':id')
  async update(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<BudgetItem>,
  ) {
    return this.weddingService.updateBudgetItem(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    await this.weddingService.deleteBudgetItem(id);
  }
}
