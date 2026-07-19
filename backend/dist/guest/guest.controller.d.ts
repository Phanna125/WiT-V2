import { WeddingService } from '../wedding/wedding.service';
import { Guest } from '../entities/guest.entity';
export declare class GuestController {
    private readonly weddingService;
    constructor(weddingService: WeddingService);
    create(weddingId: number, data: Partial<Guest>): Promise<Guest>;
    getAll(weddingId: number): Promise<Guest[]>;
    getOne(weddingId: number, id: number): Promise<Guest>;
    update(weddingId: number, id: number, data: Partial<Guest>): Promise<Guest>;
    delete(weddingId: number, id: number): Promise<void>;
    assignEvents(weddingId: number, id: number, body: {
        eventIds: number[];
    }): Promise<void>;
}
