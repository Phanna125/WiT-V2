import {
  Controller,
  Get,
  Post,
  Param,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { WeddingService } from '../wedding/wedding.service';
import { FileStorageService } from './file-storage.service';

@Controller('api/weddings/:weddingId')
export class MediaController {
  constructor(
    private readonly weddingService: WeddingService,
    private readonly fileStorageService: FileStorageService,
  ) {}

  // ==================== Audio Guestbook ====================

  @Post('audio')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 50 * 1024 * 1024 } }))
  async uploadAudio(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @UploadedFile() file: Express.Multer.File,
    @Query('guestName') guestName?: string,
    @Query('guestId') guestId?: string,
    @Query('duration') duration?: string,
  ) {
    const fileUrl = await this.fileStorageService.storeFile(file, `audio/${weddingId}`);

    return this.weddingService.saveAudioGuestbook({
      weddingId,
      guestId: guestId ? parseInt(guestId, 10) : undefined,
      guestName: guestName || undefined,
      fileUrl,
      durationSeconds: duration ? parseInt(duration, 10) : 0,
    });
  }

  @Get('audio')
  async getAudioGuestbook(@Param('weddingId', ParseIntPipe) weddingId: number) {
    return this.weddingService.getAudioGuestbook(weddingId);
  }

  // ==================== Media Uploads ====================

  @Post('media')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 50 * 1024 * 1024 } }))
  async uploadMedia(
    @Param('weddingId', ParseIntPipe) weddingId: number,
    @UploadedFile() file: Express.Multer.File,
    @Query('guestName') guestName?: string,
    @Query('guestId') guestId?: string,
    @Query('caption') caption?: string,
  ) {
    const fileUrl = await this.fileStorageService.storeFile(file, `media/${weddingId}`);

    return this.weddingService.saveMediaUpload({
      weddingId,
      guestId: guestId ? parseInt(guestId, 10) : undefined,
      guestName: guestName || undefined,
      fileUrl,
      fileType: file.mimetype,
      fileSize: file.size,
      caption: caption || undefined,
    });
  }

  @Get('media')
  async getMedia(@Param('weddingId', ParseIntPipe) weddingId: number) {
    return this.weddingService.getMediaUploads(weddingId);
  }
}
