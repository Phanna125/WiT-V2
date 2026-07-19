import {
  Controller,
  Get,
  Post,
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
import { Announcement } from '../entities/announcement.entity';

@Controller('api/weddings/:weddingId/announcements')
@UseGuards(JwtAuthGuard)
export class AnnouncementController {
  constructor(private readonly weddingService: WeddingService) {}

  @Post()
  async create(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Body() data: Partial<Announcement>,
  ) {
    data.weddingId = weddingId;
    return this.weddingService.createAnnouncement(data);
  }

  @Get()
  async getAll(@Param('weddingId', ParseIntPipe) weddingId: number) {
    return this.weddingService.getAnnouncements(weddingId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    await this.weddingService.deleteAnnouncement(id);
  }
}
