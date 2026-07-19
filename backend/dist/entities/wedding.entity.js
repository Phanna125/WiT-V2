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
exports.Wedding = void 0;
const typeorm_1 = require("typeorm");
let Wedding = class Wedding {
    id;
    userId;
    title;
    weddingDate;
    venue;
    description;
    budgetCap;
    coverImageUrl;
    groomName;
    brideName;
    createdAt;
    updatedAt;
};
exports.Wedding = Wedding;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Wedding.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], Wedding.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Wedding.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'wedding_date', type: 'date', nullable: true }),
    __metadata("design:type", String)
], Wedding.prototype, "weddingDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Wedding.prototype, "venue", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Wedding.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'budget_cap', type: 'decimal', precision: 15, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Wedding.prototype, "budgetCap", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cover_image_url', nullable: true }),
    __metadata("design:type", String)
], Wedding.prototype, "coverImageUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'groom_name', nullable: true }),
    __metadata("design:type", String)
], Wedding.prototype, "groomName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'bride_name', nullable: true }),
    __metadata("design:type", String)
], Wedding.prototype, "brideName", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Wedding.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Wedding.prototype, "updatedAt", void 0);
exports.Wedding = Wedding = __decorate([
    (0, typeorm_1.Entity)('weddings')
], Wedding);
//# sourceMappingURL=wedding.entity.js.map