import { WeddingService } from '../wedding/wedding.service';
import { PaymentQrCode } from '../entities/payment-qr-code.entity';
export declare class PaymentQrController {
    private readonly weddingService;
    constructor(weddingService: WeddingService);
    create(weddingId: number, data: Partial<PaymentQrCode>): Promise<PaymentQrCode>;
    getAll(weddingId: number): Promise<PaymentQrCode[]>;
    update(weddingId: number, id: number, data: Partial<PaymentQrCode>): Promise<PaymentQrCode>;
    delete(weddingId: number, id: number): Promise<void>;
}
