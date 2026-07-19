"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const user_entity_1 = require("./entities/user.entity");
const wedding_entity_1 = require("./entities/wedding.entity");
const guest_entity_1 = require("./entities/guest.entity");
const event_entity_1 = require("./entities/event.entity");
const guest_event_entity_1 = require("./entities/guest-event.entity");
const rsvp_entity_1 = require("./entities/rsvp.entity");
const budget_item_entity_1 = require("./entities/budget-item.entity");
const seating_table_entity_1 = require("./entities/seating-table.entity");
const announcement_entity_1 = require("./entities/announcement.entity");
const media_upload_entity_1 = require("./entities/media-upload.entity");
const payment_qr_code_entity_1 = require("./entities/payment-qr-code.entity");
const audio_guestbook_entity_1 = require("./entities/audio-guestbook.entity");
const auth_module_1 = require("./auth/auth.module");
const wedding_module_1 = require("./wedding/wedding.module");
const guest_module_1 = require("./guest/guest.module");
const event_module_1 = require("./event/event.module");
const rsvp_module_1 = require("./rsvp/rsvp.module");
const budget_module_1 = require("./budget/budget.module");
const seating_module_1 = require("./seating/seating.module");
const announcement_module_1 = require("./announcement/announcement.module");
const media_module_1 = require("./media/media.module");
const payment_qr_module_1 = require("./payment-qr/payment-qr.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    type: 'mysql',
                    host: configService.get('DB_HOST', 'localhost'),
                    port: configService.get('DB_PORT', 3306),
                    username: configService.get('DB_USER', 'root'),
                    password: configService.get('DB_PASS', ''),
                    database: configService.get('DB_NAME', 'wedding_platform'),
                    entities: [
                        user_entity_1.User,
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
                    ],
                    synchronize: true,
                    charset: 'utf8mb4',
                }),
            }),
            auth_module_1.AuthModule,
            wedding_module_1.WeddingModule,
            guest_module_1.GuestModule,
            event_module_1.EventModule,
            rsvp_module_1.RsvpModule,
            budget_module_1.BudgetModule,
            seating_module_1.SeatingModule,
            announcement_module_1.AnnouncementModule,
            media_module_1.MediaModule,
            payment_qr_module_1.PaymentQrModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map