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
exports.Guest = void 0;
const typeorm_1 = require("typeorm");
let Guest = class Guest {
    id;
    weddingId;
    fullName;
    phone;
    email;
    dietaryRestrictions;
    accessToken;
    groupName;
    tableNumber;
    plusOneAllowed;
    notes;
    angPao;
    createdAt;
};
exports.Guest = Guest;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Guest.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'wedding_id' }),
    __metadata("design:type", Number)
], Guest.prototype, "weddingId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'full_name' }),
    __metadata("design:type", String)
], Guest.prototype, "fullName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Guest.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Guest.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'dietary_restrictions', nullable: true }),
    __metadata("design:type", String)
], Guest.prototype, "dietaryRestrictions", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'access_token', unique: true }),
    __metadata("design:type", String)
], Guest.prototype, "accessToken", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'group_name', nullable: true }),
    __metadata("design:type", String)
], Guest.prototype, "groupName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'table_number', nullable: true }),
    __metadata("design:type", String)
], Guest.prototype, "tableNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'plus_one_allowed', default: false }),
    __metadata("design:type", Boolean)
], Guest.prototype, "plusOneAllowed", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Guest.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ang_pao', type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Guest.prototype, "angPao", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Guest.prototype, "createdAt", void 0);
exports.Guest = Guest = __decorate([
    (0, typeorm_1.Entity)('guests')
], Guest);
//# sourceMappingURL=guest.entity.js.map