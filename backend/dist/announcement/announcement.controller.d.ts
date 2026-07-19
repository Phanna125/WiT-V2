import { WeddingService } from '../wedding/wedding.service';
import { Announcement } from '../entities/announcement.entity';
export declare class AnnouncementController {
    private readonly weddingService;
    constructor(weddingService: WeddingService);
    create(weddingId: number, data: Partial<Announcement>): Promise<Announcement>;
    getAll(weddingId: number): Promise<Announcement[]>;
    delete(weddingId: number, id: number): Promise<void>;
}
