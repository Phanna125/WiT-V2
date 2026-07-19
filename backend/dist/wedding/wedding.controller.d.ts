import { WeddingService } from './wedding.service';
import { Wedding } from '../entities/wedding.entity';
export declare class WeddingController {
    private readonly weddingService;
    constructor(weddingService: WeddingService);
    create(req: any, data: Partial<Wedding>): Promise<Wedding>;
    getMyWeddings(req: any): Promise<Wedding[]>;
    getWedding(id: number): Promise<Wedding>;
    update(id: number, data: Partial<Wedding>): Promise<Wedding>;
    delete(id: number): Promise<void>;
    getStats(id: number): Promise<{
        totalGuests: number;
        totalAttending: number;
        totalDeclined: number;
        totalPending: number;
        totalPlusOnes: number;
        totalEstimatedBudget: number;
        totalActualSpent: number;
        budgetCap: number;
        perHeadCost: number;
        mediaCount: number;
        audioCount: number;
        eventStats: {
            eventId: number;
            eventName: string;
            attending: number;
            declined: number;
            pending: number;
        }[];
        contributorTotals: Record<string, number>;
    }>;
}
