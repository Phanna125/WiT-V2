import { WeddingService } from '../wedding/wedding.service';
import { BudgetItem } from '../entities/budget-item.entity';
export declare class BudgetController {
    private readonly weddingService;
    constructor(weddingService: WeddingService);
    create(weddingId: number, data: Partial<BudgetItem>): Promise<BudgetItem>;
    getAll(weddingId: number): Promise<BudgetItem[]>;
    update(weddingId: number, id: number, data: Partial<BudgetItem>): Promise<BudgetItem>;
    delete(weddingId: number, id: number): Promise<void>;
}
