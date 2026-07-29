"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeddingService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const uuid_1 = require("uuid");
const wedding_entity_1 = require("../entities/wedding.entity");
const guest_entity_1 = require("../entities/guest.entity");
const event_entity_1 = require("../entities/event.entity");
const guest_event_entity_1 = require("../entities/guest-event.entity");
const rsvp_entity_1 = require("../entities/rsvp.entity");
const budget_item_entity_1 = require("../entities/budget-item.entity");
const seating_table_entity_1 = require("../entities/seating-table.entity");
const announcement_entity_1 = require("../entities/announcement.entity");
const media_upload_entity_1 = require("../entities/media-upload.entity");
const payment_qr_code_entity_1 = require("../entities/payment-qr-code.entity");
const audio_guestbook_entity_1 = require("../entities/audio-guestbook.entity");
let WeddingService = class WeddingService {
    weddingRepo;
    guestRepo;
    eventRepo;
    guestEventRepo;
    rsvpRepo;
    budgetItemRepo;
    seatingTableRepo;
    announcementRepo;
    mediaUploadRepo;
    paymentQrCodeRepo;
    audioGuestbookRepo;
    constructor(weddingRepo, guestRepo, eventRepo, guestEventRepo, rsvpRepo, budgetItemRepo, seatingTableRepo, announcementRepo, mediaUploadRepo, paymentQrCodeRepo, audioGuestbookRepo) {
        this.weddingRepo = weddingRepo;
        this.guestRepo = guestRepo;
        this.eventRepo = eventRepo;
        this.guestEventRepo = guestEventRepo;
        this.rsvpRepo = rsvpRepo;
        this.budgetItemRepo = budgetItemRepo;
        this.seatingTableRepo = seatingTableRepo;
        this.announcementRepo = announcementRepo;
        this.mediaUploadRepo = mediaUploadRepo;
        this.paymentQrCodeRepo = paymentQrCodeRepo;
        this.audioGuestbookRepo = audioGuestbookRepo;
    }
    async createWedding(data) {
        const wedding = this.weddingRepo.create(data);
        return this.weddingRepo.save(wedding);
    }
    async getWedding(id) {
        const wedding = await this.weddingRepo.findOne({ where: { id } });
        if (!wedding)
            throw new common_1.NotFoundException('Wedding not found');
        return wedding;
    }
    async getWeddingsByUser(userId) {
        return this.weddingRepo.find({ where: { userId } });
    }
    async updateWedding(id, data) {
        const wedding = await this.getWedding(id);
        Object.assign(wedding, {
            title: data.title ?? wedding.title,
            weddingDate: data.weddingDate ?? wedding.weddingDate,
            venue: data.venue ?? wedding.venue,
            description: data.description ?? wedding.description,
            budgetCap: data.budgetCap ?? wedding.budgetCap,
            coverImageUrl: data.coverImageUrl ?? wedding.coverImageUrl,
            groomName: data.groomName ?? wedding.groomName,
            brideName: data.brideName ?? wedding.brideName,
        });
        return this.weddingRepo.save(wedding);
    }
    async deleteWedding(id) {
        await this.weddingRepo.delete(id);
    }
    async createGuest(data) {
        if (!data.accessToken) {
            data.accessToken = (0, uuid_1.v4)().replace(/-/g, '').substring(0, 12);
        }
        const guest = this.guestRepo.create(data);
        return this.guestRepo.save(guest);
    }
    async getGuestsByWedding(weddingId) {
        return this.guestRepo.find({ where: { weddingId } });
    }
    async getGuest(id) {
        const guest = await this.guestRepo.findOne({ where: { id } });
        if (!guest)
            throw new common_1.NotFoundException('Guest not found');
        return guest;
    }
    async updateGuest(id, data) {
        const guest = await this.getGuest(id);
        Object.assign(guest, {
            fullName: data.fullName ?? guest.fullName,
            phone: data.phone ?? guest.phone,
            email: data.email ?? guest.email,
            dietaryRestrictions: data.dietaryRestrictions ?? guest.dietaryRestrictions,
            groupName: data.groupName ?? guest.groupName,
            tableNumber: data.tableNumber ?? guest.tableNumber,
            plusOneAllowed: data.plusOneAllowed ?? guest.plusOneAllowed,
            notes: data.notes ?? guest.notes,
            angPao: data.angPao ?? guest.angPao,
        });
        return this.guestRepo.save(guest);
    }
    async deleteGuest(id) {
        await this.guestRepo.delete(id);
    }
    async createEvent(data) {
        const event = this.eventRepo.create(data);
        return this.eventRepo.save(event);
    }
    async getEventsByWedding(weddingId) {
        return this.eventRepo.find({
            where: { weddingId },
            order: { eventOrder: 'ASC' },
        });
    }
    async updateEvent(id, data) {
        const event = await this.eventRepo.findOne({ where: { id } });
        if (!event)
            throw new common_1.NotFoundException('Event not found');
        Object.assign(event, {
            name: data.name ?? event.name,
            description: data.description ?? event.description,
            location: data.location ?? event.location,
            address: data.address ?? event.address,
            startTime: data.startTime ?? event.startTime,
            endTime: data.endTime ?? event.endTime,
            eventOrder: data.eventOrder ?? event.eventOrder,
            latitude: data.latitude ?? event.latitude,
            longitude: data.longitude ?? event.longitude,
            icon: data.icon ?? event.icon,
            color: data.color ?? event.color,
        });
        return this.eventRepo.save(event);
    }
    async deleteEvent(id) {
        await this.eventRepo.delete(id);
    }
    async assignGuestToEvents(guestId, eventIds) {
        await this.guestEventRepo.delete({ guestId });
        const entries = eventIds.map((eventId) => this.guestEventRepo.create({ guestId, eventId }));
        await this.guestEventRepo.save(entries);
    }
    async getEventsForGuest(guestId) {
        const guestEvents = await this.guestEventRepo.find({ where: { guestId } });
        if (guestEvents.length === 0) {
            const guest = await this.getGuest(guestId);
            return this.getEventsByWedding(guest.weddingId);
        }
        const eventIds = guestEvents.map((ge) => ge.eventId);
        return this.eventRepo.find({ where: { id: (0, typeorm_2.In)(eventIds) } });
    }
    async getGuestPortalData(accessToken) {
        const guest = await this.guestRepo.findOne({ where: { accessToken } });
        if (!guest)
            throw new common_1.NotFoundException('Invalid access token');
        const wedding = await this.getWedding(guest.weddingId);
        const events = await this.getEventsForGuest(guest.id);
        const rsvps = await this.rsvpRepo.find({ where: { guestId: guest.id } });
        const paymentQrCodes = await this.paymentQrCodeRepo.find({ where: { weddingId: wedding.id } });
        const announcements = await this.announcementRepo.find({
            where: { weddingId: wedding.id },
            order: { createdAt: 'DESC' },
        });
        const seatingTables = await this.seatingTableRepo.find({ where: { weddingId: wedding.id } });
        return {
            wedding,
            guest,
            events,
            rsvps,
            paymentQrCodes,
            announcements,
            seatingTables,
        };
    }
    async submitRsvp(accessToken, request) {
        const guest = await this.guestRepo.findOne({ where: { accessToken } });
        if (!guest)
            throw new common_1.NotFoundException('Invalid access token');
        if (request.dietaryRestrictions !== undefined) {
            guest.dietaryRestrictions = request.dietaryRestrictions;
            await this.guestRepo.save(guest);
        }
        const savedRsvps = [];
        for (const eventRsvp of request.eventRsvps) {
            let rsvp = await this.rsvpRepo.findOne({
                where: { guestId: guest.id, eventId: eventRsvp.eventId },
            });
            if (!rsvp) {
                rsvp = this.rsvpRepo.create();
            }
            rsvp.guestId = guest.id;
            rsvp.eventId = eventRsvp.eventId;
            rsvp.status = eventRsvp.status;
            rsvp.plusOneCount = eventRsvp.plusOneCount ?? 0;
            rsvp.notes = request.notes ?? undefined;
            rsvp.respondedAt = new Date();
            savedRsvps.push(await this.rsvpRepo.save(rsvp));
        }
        return savedRsvps;
    }
    async createBudgetItem(data) {
        const item = this.budgetItemRepo.create(data);
        return this.budgetItemRepo.save(item);
    }
    async getBudgetItems(weddingId) {
        return this.budgetItemRepo.find({ where: { weddingId } });
    }
    async updateBudgetItem(id, data) {
        const item = await this.budgetItemRepo.findOne({ where: { id } });
        if (!item)
            throw new common_1.NotFoundException('Budget item not found');
        Object.assign(item, {
            category: data.category ?? item.category,
            description: data.description ?? item.description,
            vendorName: data.vendorName ?? item.vendorName,
            estimatedCost: data.estimatedCost ?? item.estimatedCost,
            actualCost: data.actualCost ?? item.actualCost,
            paidStatus: data.paidStatus ?? item.paidStatus,
            dueDate: data.dueDate ?? item.dueDate,
            contributor: data.contributor ?? item.contributor,
            notes: data.notes ?? item.notes,
        });
        return this.budgetItemRepo.save(item);
    }
    async deleteBudgetItem(id) {
        await this.budgetItemRepo.delete(id);
    }
    async createSeatingTable(data) {
        const table = this.seatingTableRepo.create(data);
        return this.seatingTableRepo.save(table);
    }
    async getSeatingTables(weddingId) {
        return this.seatingTableRepo.find({ where: { weddingId } });
    }
    async updateSeatingTable(id, data) {
        const table = await this.seatingTableRepo.findOne({ where: { id } });
        if (!table)
            throw new common_1.NotFoundException('Seating table not found');
        Object.assign(table, {
            tableName: data.tableName ?? table.tableName,
            capacity: data.capacity ?? table.capacity,
            positionX: data.positionX ?? table.positionX,
            positionY: data.positionY ?? table.positionY,
            shape: data.shape ?? table.shape,
        });
        return this.seatingTableRepo.save(table);
    }
    async deleteSeatingTable(id) {
        await this.seatingTableRepo.delete(id);
    }
    async createAnnouncement(data) {
        data.sentAt = new Date();
        const announcement = this.announcementRepo.create(data);
        return this.announcementRepo.save(announcement);
    }
    async getAnnouncements(weddingId) {
        return this.announcementRepo.find({
            where: { weddingId },
            order: { createdAt: 'DESC' },
        });
    }
    async deleteAnnouncement(id) {
        await this.announcementRepo.delete(id);
    }
    async createPaymentQrCode(data) {
        const qr = this.paymentQrCodeRepo.create(data);
        return this.paymentQrCodeRepo.save(qr);
    }
    async getPaymentQrCodes(weddingId) {
        return this.paymentQrCodeRepo.find({ where: { weddingId } });
    }
    async updatePaymentQrCode(id, data) {
        const qr = await this.paymentQrCodeRepo.findOne({ where: { id } });
        if (!qr)
            throw new common_1.NotFoundException('Payment QR code not found');
        Object.assign(qr, {
            bankName: data.bankName ?? qr.bankName,
            accountName: data.accountName ?? qr.accountName,
            accountNumber: data.accountNumber ?? qr.accountNumber,
            qrImageUrl: data.qrImageUrl ?? qr.qrImageUrl,
            description: data.description ?? qr.description,
            isPrimary: data.isPrimary ?? qr.isPrimary,
        });
        return this.paymentQrCodeRepo.save(qr);
    }
    async deletePaymentQrCode(id) {
        await this.paymentQrCodeRepo.delete(id);
    }
    async saveAudioGuestbook(data) {
        const audio = this.audioGuestbookRepo.create(data);
        return this.audioGuestbookRepo.save(audio);
    }
    async getAudioGuestbook(weddingId) {
        return this.audioGuestbookRepo.find({
            where: { weddingId },
            order: { createdAt: 'DESC' },
        });
    }
    async saveMediaUpload(data) {
        const media = this.mediaUploadRepo.create(data);
        return this.mediaUploadRepo.save(media);
    }
    async getMediaUploads(weddingId) {
        return this.mediaUploadRepo.find({
            where: { weddingId },
            order: { createdAt: 'DESC' },
        });
    }
    async getDashboardStats(weddingId) {
        const wedding = await this.getWedding(weddingId);
        const guests = await this.guestRepo.find({ where: { weddingId } });
        const events = await this.eventRepo.find({
            where: { weddingId },
            order: { eventOrder: 'ASC' },
        });
        const budgetItems = await this.budgetItemRepo.find({ where: { weddingId } });
        let totalAttending = 0;
        let totalDeclined = 0;
        let totalPending = 0;
        let totalPlusOnes = 0;
        const eventStats = [];
        for (const event of events) {
            const attending = await this.rsvpRepo.count({
                where: { eventId: event.id, status: 'ATTENDING' },
            });
            const declined = await this.rsvpRepo.count({
                where: { eventId: event.id, status: 'DECLINED' },
            });
            const pending = await this.rsvpRepo.count({
                where: { eventId: event.id, status: 'PENDING' },
            });
            totalAttending += attending;
            totalDeclined += declined;
            totalPending += pending;
            eventStats.push({
                eventId: event.id,
                eventName: event.name,
                attending,
                declined,
                pending,
            });
        }
        const allRsvps = [];
        for (const guest of guests) {
            const guestRsvps = await this.rsvpRepo.find({ where: { guestId: guest.id } });
            allRsvps.push(...guestRsvps);
        }
        totalPlusOnes = allRsvps
            .filter((r) => r.status === 'ATTENDING')
            .reduce((sum, r) => sum + (r.plusOneCount || 0), 0);
        const totalEstimatedBudget = budgetItems.reduce((sum, item) => sum + Number(item.estimatedCost || 0), 0);
        const totalActualSpent = budgetItems.reduce((sum, item) => sum + Number(item.actualCost || 0), 0);
        const totalHeads = totalAttending + totalPlusOnes;
        const perHeadCost = totalHeads > 0 && totalEstimatedBudget > 0
            ? Math.round((totalEstimatedBudget / totalHeads) * 100) / 100
            : 0;
        const contributorTotals = {};
        budgetItems
            .filter((item) => item.contributor)
            .forEach((item) => {
            const key = item.contributor;
            contributorTotals[key] = (contributorTotals[key] || 0) + Number(item.actualCost || 0);
        });
        const mediaCount = await this.mediaUploadRepo.count({ where: { weddingId } });
        const audioEntries = await this.audioGuestbookRepo.find({
            where: { weddingId },
        });
        const audioCount = audioEntries.length;
        return {
            totalGuests: guests.length,
            totalAttending,
            totalDeclined,
            totalPending,
            totalPlusOnes,
            totalEstimatedBudget,
            totalActualSpent,
            budgetCap: Number(wedding.budgetCap || 0),
            perHeadCost,
            mediaCount,
            audioCount,
            eventStats,
            contributorTotals,
        };
    }
};
exports.WeddingService = WeddingService;
exports.WeddingService = WeddingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(wedding_entity_1.Wedding)),
    __param(1, (0, typeorm_1.InjectRepository)(guest_entity_1.Guest)),
    __param(2, (0, typeorm_1.InjectRepository)(event_entity_1.Event)),
    __param(3, (0, typeorm_1.InjectRepository)(guest_event_entity_1.GuestEvent)),
    __param(4, (0, typeorm_1.InjectRepository)(rsvp_entity_1.Rsvp)),
    __param(5, (0, typeorm_1.InjectRepository)(budget_item_entity_1.BudgetItem)),
    __param(6, (0, typeorm_1.InjectRepository)(seating_table_entity_1.SeatingTable)),
    __param(7, (0, typeorm_1.InjectRepository)(announcement_entity_1.Announcement)),
    __param(8, (0, typeorm_1.InjectRepository)(media_upload_entity_1.MediaUpload)),
    __param(9, (0, typeorm_1.InjectRepository)(payment_qr_code_entity_1.PaymentQrCode)),
    __param(10, (0, typeorm_1.InjectRepository)(audio_guestbook_entity_1.AudioGuestbook)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], WeddingService);
//# sourceMappingURL=wedding.service.js.map