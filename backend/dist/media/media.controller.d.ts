import { WeddingService } from '../wedding/wedding.service';
import { FileStorageService } from './file-storage.service';
export declare class MediaController {
    private readonly weddingService;
    private readonly fileStorageService;
    constructor(weddingService: WeddingService, fileStorageService: FileStorageService);
    uploadAudio(weddingId: number, file: Express.Multer.File, guestName?: string, guestId?: string, duration?: string): Promise<import("../entities/audio-guestbook.entity").AudioGuestbook>;
    getAudioGuestbook(weddingId: number): Promise<import("../entities/audio-guestbook.entity").AudioGuestbook[]>;
    uploadMedia(weddingId: number, file: Express.Multer.File, guestName?: string, guestId?: string, caption?: string): Promise<import("../entities/media-upload.entity").MediaUpload>;
    getMedia(weddingId: number): Promise<import("../entities/media-upload.entity").MediaUpload[]>;
}
