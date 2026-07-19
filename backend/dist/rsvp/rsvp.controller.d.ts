import { WeddingService } from '../wedding/wedding.service';
export declare class RsvpController {
    private readonly weddingService;
    constructor(weddingService: WeddingService);
    getGuestPortal(token: string): Promise<{
        wedding: import("../entities/wedding.entity").Wedding;
        guest: import("../entities/guest.entity").Guest;
        events: import("../entities/event.entity").Event[];
        rsvps: import("../entities/rsvp.entity").Rsvp[];
        paymentQrCodes: import("../entities/payment-qr-code.entity").PaymentQrCode[];
        announcements: import("../entities/announcement.entity").Announcement[];
        seatingTables: import("../entities/seating-table.entity").SeatingTable[];
    }>;
    submitRsvp(token: string, body: {
        dietaryRestrictions?: string;
        notes?: string;
        eventRsvps: Array<{
            eventId: number;
            status: string;
            plusOneCount?: number;
        }>;
    }): Promise<import("../entities/rsvp.entity").Rsvp[]>;
}
