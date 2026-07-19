import { Module } from '@nestjs/common';
import { WeddingModule } from '../wedding/wedding.module';
import { MediaController } from './media.controller';
import { FileStorageService } from './file-storage.service';

@Module({
  imports: [WeddingModule],
  controllers: [MediaController],
  providers: [FileStorageService],
})
export class MediaModule {}
