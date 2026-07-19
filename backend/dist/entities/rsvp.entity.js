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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rsvp = void 0;
const typeorm_1 = require("typeorm");
let Rsvp = class Rsvp {
    id;
    guestId;
    eventId;
    status;
    plusOneCount;
    notes;
    respondedAt;
    createdAt;
};
exports.Rsvp = Rsvp;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Rsvp.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'guest_id' }),
    __metadata("design:type", Number)
], Rsvp.prototype, "guestId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'event_id' }),
    __metadata("design:type", Number)
], Rsvp.prototype, "eventId", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 'PENDING' }),
    __metadata("design:type", String)
], Rsvp.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'plus_one_count', default: 0 }),
    __metadata("design:type", Number)
], Rsvp.prototype, "plusOneCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Rsvp.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'responded_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], Rsvp.prototype, "respondedAt", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Rsvp.prototype, "createdAt", void 0);
exports.Rsvp = Rsvp = __decorate([
    (0, typeorm_1.Entity)('rsvps'),
    (0, typeorm_1.Unique)(['guestId', 'eventId'])
], Rsvp);
//# sourceMappingURL=rsvp.entity.js.map