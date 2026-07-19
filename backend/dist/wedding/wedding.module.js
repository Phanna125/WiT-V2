"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeddingModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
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
const wedding_controller_1 = require("./wedding.controller");
const wedding_service_1 = require("./wedding.service");
let WeddingModule = class WeddingModule {
};
exports.WeddingModule = WeddingModule;
exports.WeddingModule = WeddingModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                wedding_entity_1.Wedding,
                guest_entity_1.Guest,
                event_entity_1.Event,
                guest_event_entity_1.GuestEvent,
                rsvp_entity_1.Rsvp,
                budget_item_entity_1.BudgetItem,
                seating_table_entity_1.SeatingTable,
                announcement_entity_1.Announcement,
                media_upload_entity_1.MediaUpload,
                payment_qr_code_entity_1.PaymentQrCode,
                audio_guestbook_entity_1.AudioGuestbook,
            ]),
        ],
        controllers: [wedding_controller_1.WeddingController],
        providers: [wedding_service_1.WeddingService],
        exports: [wedding_service_1.WeddingService],
    })
], WeddingModule);
//# sourceMappingURL=wedding.module.js.map