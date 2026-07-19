import { WeddingService } from '../wedding/wedding.service';
import { Event } from '../entities/event.entity';
export declare class EventController {
    private readonly weddingService;
    constructor(weddingService: WeddingService);
    create(weddingId: number, data: Partial<Event>): Promise<Event>;
    getAll(weddingId: number): Promise<Event[]>;
    update(weddingId: number, id: number, data: Partial<Event>): Promise<Event>;
    delete(weddingId: number, id: number): Promise<void>;
}
