import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

import { Wedding } from '../entities/wedding.entity';
import { Guest } from '../entities/guest.entity';
import { Event } from '../entities/event.entity';
import { GuestEvent } from '../entities/guest-event.entity';
import { Rsvp } from '../entities/rsvp.entity';
import { BudgetItem } from '../entities/budget-item.entity';
import { SeatingTable } from '../entities/seating-table.entity';
import { Announcement } from '../entities/announcement.entity';
import { MediaUpload } from '../entities/media-upload.entity';
import { PaymentQrCode } from '../entities/payment-qr-code.entity';
import { AudioGuestbook } from '../entities/audio-guestbook.entity';

@Injectable()
export class WeddingService {
  constructor(
    @InjectRepository(Wedding) private readonly weddingRepo: Repository<Wedding>,
    @InjectRepository(Guest) private readonly guestRepo: Repository<Guest>,
    @InjectRepository(Event) private readonly eventRepo: Repository<Event>,
    @InjectRepository(GuestEvent) private readonly guestEventRepo: Repository<GuestEvent>,
    @InjectRepository(Rsvp) private readonly rsvpRepo: Repository<Rsvp>,
    @InjectRepository(BudgetItem) private readonly budgetItemRepo: Repository<BudgetItem>,
    @InjectRepository(SeatingTable) private readonly seatingTableRepo: Repository<SeatingTable>,
    @InjectRepository(Announcement) private readonly announcementRepo: Repository<Announcement>,
    @InjectRepository(MediaUpload) private readonly mediaUploadRepo: Repository<MediaUpload>,
    @InjectRepository(PaymentQrCode) private readonly paymentQrCodeRepo: Repository<PaymentQrCode>,
    @InjectRepository(AudioGuestbook) private readonly audioGuestbookRepo: Repository<AudioGuestbook>,
  ) {}

  // ==================== Wedding CRUD ====================

  async createWedding(data: Partial<Wedding>): Promise<Wedding> {
    const wedding = this.weddingRepo.create(data);
    return this.weddingRepo.save(wedding);
  }

  async getWedding(id: number): Promise<Wedding> {
    const wedding = await this.weddingRepo.findOne({ where: { id } });
    if (!wedding) throw new NotFoundException('Wedding not found');
    return wedding;
  }

  async getWeddingsByUser(userId: number): Promise<Wedding[]> {
    return this.weddingRepo.find({ where: { userId } });
  }

  async updateWedding(id: number, data: Partial<Wedding>): Promise<Wedding> {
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

  async deleteWedding(id: number): Promise<void> {
    await this.weddingRepo.delete(id);
  }

  // ==================== Guest CRUD ====================

  async createGuest(data: Partial<Guest>): Promise<Guest> {
    if (!data.accessToken) {
      data.accessToken = uuidv4().replace(/-/g, '').substring(0, 12);
    }
    const guest = this.guestRepo.create(data);
    return this.guestRepo.save(guest);
  }

  async getGuestsByWedding(weddingId: number): Promise<Guest[]> {
    return this.guestRepo.find({ where: { weddingId } });
  }

  async getGuest(id: number): Promise<Guest> {
    const guest = await this.guestRepo.findOne({ where: { id } });
    if (!guest) throw new NotFoundException('Guest not found');
    return guest;
  }

  async updateGuest(id: number, data: Partial<Guest>): Promise<Guest> {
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

  async deleteGuest(id: number): Promise<void> {
    await this.guestRepo.delete(id);
  }

  // ==================== Event CRUD ====================

  async createEvent(data: Partial<Event>): Promise<Event> {
    const event = this.eventRepo.create(data);
    return this.eventRepo.save(event);
  }

  async getEventsByWedding(weddingId: number): Promise<Event[]> {
    return this.eventRepo.find({
      where: { weddingId },
      order: { eventOrder: 'ASC' },
    });
  }

  async updateEvent(id: number, data: Partial<Event>): Promise<Event> {
    const event = await this.eventRepo.findOne({ where: { id } });
    if (!event) throw new NotFoundException('Event not found');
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

  async deleteEvent(id: number): Promise<void> {
    await this.eventRepo.delete(id);
  }

  // ==================== Guest-Event Assignment ====================

  async assignGuestToEvents(guestId: number, eventIds: number[]): Promise<void> {
    await this.guestEventRepo.delete({ guestId });
    const entries = eventIds.map((eventId) =>
      this.guestEventRepo.create({ guestId, eventId }),
    );
    await this.guestEventRepo.save(entries);
  }

  async getEventsForGuest(guestId: number): Promise<Event[]> {
    const guestEvents = await this.guestEventRepo.find({ where: { guestId } });
    if (guestEvents.length === 0) {
      const guest = await this.getGuest(guestId);
      return this.getEventsByWedding(guest.weddingId);
    }
    const eventIds = guestEvents.map((ge) => ge.eventId);
    return this.eventRepo.find({ where: { id: In(eventIds) } });
  }

  // ==================== RSVP ====================

  async getGuestPortalData(accessToken: string) {
    const guest = await this.guestRepo.findOne({ where: { accessToken } });
    if (!guest) throw new NotFoundException('Invalid access token');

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

  async submitRsvp(
    accessToken: string,
    request: {
      dietaryRestrictions?: string;
      notes?: string;
      eventRsvps: Array<{ eventId: number; status: string; plusOneCount?: number }>;
    },
  ): Promise<Rsvp[]> {
    const guest = await this.guestRepo.findOne({ where: { accessToken } });
    if (!guest) throw new NotFoundException('Invalid access token');

    if (request.dietaryRestrictions !== undefined) {
      guest.dietaryRestrictions = request.dietaryRestrictions;
      await this.guestRepo.save(guest);
    }

    const savedRsvps: Rsvp[] = [];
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

  // ==================== Budget ====================

  async createBudgetItem(data: Partial<BudgetItem>): Promise<BudgetItem> {
    const item = this.budgetItemRepo.create(data);
    return this.budgetItemRepo.save(item);
  }

  async getBudgetItems(weddingId: number): Promise<BudgetItem[]> {
    return this.budgetItemRepo.find({ where: { weddingId } });
  }

  async updateBudgetItem(id: number, data: Partial<BudgetItem>): Promise<BudgetItem> {
    const item = await this.budgetItemRepo.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Budget item not found');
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

  async deleteBudgetItem(id: number): Promise<void> {
    await this.budgetItemRepo.delete(id);
  }

  // ==================== Seating ====================

  async createSeatingTable(data: Partial<SeatingTable>): Promise<SeatingTable> {
    const table = this.seatingTableRepo.create(data);
    return this.seatingTableRepo.save(table);
  }

  async getSeatingTables(weddingId: number): Promise<SeatingTable[]> {
    return this.seatingTableRepo.find({ where: { weddingId } });
  }

  async updateSeatingTable(id: number, data: Partial<SeatingTable>): Promise<SeatingTable> {
    const table = await this.seatingTableRepo.findOne({ where: { id } });
    if (!table) throw new NotFoundException('Seating table not found');
    Object.assign(table, {
      tableName: data.tableName ?? table.tableName,
      capacity: data.capacity ?? table.capacity,
      positionX: data.positionX ?? table.positionX,
      positionY: data.positionY ?? table.positionY,
      shape: data.shape ?? table.shape,
    });
    return this.seatingTableRepo.save(table);
  }

  async deleteSeatingTable(id: number): Promise<void> {
    await this.seatingTableRepo.delete(id);
  }

  // ==================== Announcements ====================

  async createAnnouncement(data: Partial<Announcement>): Promise<Announcement> {
    data.sentAt = new Date();
    const announcement = this.announcementRepo.create(data);
    return this.announcementRepo.save(announcement);
  }

  async getAnnouncements(weddingId: number): Promise<Announcement[]> {
    return this.announcementRepo.find({
      where: { weddingId },
      order: { createdAt: 'DESC' },
    });
  }

  async deleteAnnouncement(id: number): Promise<void> {
    await this.announcementRepo.delete(id);
  }

  // ==================== Payment QR Codes ====================

  async createPaymentQrCode(data: Partial<PaymentQrCode>): Promise<PaymentQrCode> {
    const qr = this.paymentQrCodeRepo.create(data);
    return this.paymentQrCodeRepo.save(qr);
  }

  async getPaymentQrCodes(weddingId: number): Promise<PaymentQrCode[]> {
    return this.paymentQrCodeRepo.find({ where: { weddingId } });
  }

  async updatePaymentQrCode(id: number, data: Partial<PaymentQrCode>): Promise<PaymentQrCode> {
    const qr = await this.paymentQrCodeRepo.findOne({ where: { id } });
    if (!qr) throw new NotFoundException('Payment QR code not found');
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

  async deletePaymentQrCode(id: number): Promise<void> {
    await this.paymentQrCodeRepo.delete(id);
  }

  // ==================== Media ====================

  async saveAudioGuestbook(data: Partial<AudioGuestbook>): Promise<AudioGuestbook> {
    const audio = this.audioGuestbookRepo.create(data);
    return this.audioGuestbookRepo.save(audio);
  }

  async getAudioGuestbook(weddingId: number): Promise<AudioGuestbook[]> {
    return this.audioGuestbookRepo.find({
      where: { weddingId },
      order: { createdAt: 'DESC' },
    });
  }

  async saveMediaUpload(data: Partial<MediaUpload>): Promise<MediaUpload> {
    const media = this.mediaUploadRepo.create(data);
    return this.mediaUploadRepo.save(media);
  }

  async getMediaUploads(weddingId: number): Promise<MediaUpload[]> {
    return this.mediaUploadRepo.find({
      where: { weddingId },
      order: { createdAt: 'DESC' },
    });
  }

  // ==================== Dashboard Stats ====================

  async getDashboardStats(weddingId: number) {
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

    const eventStats: Array<{
      eventId: number;
      eventName: string;
      attending: number;
      declined: number;
      pending: number;
    }> = [];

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

    // Count plus-ones
    const allRsvps: Rsvp[] = [];
    for (const guest of guests) {
      const guestRsvps = await this.rsvpRepo.find({ where: { guestId: guest.id } });
      allRsvps.push(...guestRsvps);
    }
    totalPlusOnes = allRsvps
      .filter((r) => r.status === 'ATTENDING')
      .reduce((sum, r) => sum + (r.plusOneCount || 0), 0);

    // Budget aggregation
    const totalEstimatedBudget = budgetItems.reduce(
      (sum, item) => sum + Number(item.estimatedCost || 0),
      0,
    );
    const totalActualSpent = budgetItems.reduce(
      (sum, item) => sum + Number(item.actualCost || 0),
      0,
    );

    // Per-head cost
    const totalHeads = totalAttending + totalPlusOnes;
    const perHeadCost =
      totalHeads > 0 && totalEstimatedBudget > 0
        ? Math.round((totalEstimatedBudget / totalHeads) * 100) / 100
        : 0;

    // Contributor totals
    const contributorTotals: Record<string, number> = {};
    budgetItems
      .filter((item) => item.contributor)
      .forEach((item) => {
        const key = item.contributor;
        contributorTotals[key] = (contributorTotals[key] || 0) + Number(item.actualCost || 0);
      });

    // Media counts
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
}
