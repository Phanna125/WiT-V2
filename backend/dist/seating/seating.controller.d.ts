import { WeddingService } from '../wedding/wedding.service';
import { SeatingTable } from '../entities/seating-table.entity';
export declare class SeatingController {
    private readonly weddingService;
    constructor(weddingService: WeddingService);
    create(weddingId: number, data: Partial<SeatingTable>): Promise<SeatingTable>;
    getAll(weddingId: number): Promise<SeatingTable[]>;
    update(weddingId: number, id: number, data: Partial<SeatingTable>): Promise<SeatingTable>;
    delete(weddingId: number, id: number): Promise<void>;
}
