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
exports.PaymentQrCode = void 0;
const typeorm_1 = require("typeorm");
let PaymentQrCode = class PaymentQrCode {
    id;
    weddingId;
    bankName;
    accountName;
    accountNumber;
    qrImageUrl;
    description;
    isPrimary;
    createdAt;
};
exports.PaymentQrCode = PaymentQrCode;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], PaymentQrCode.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'wedding_id' }),
    __metadata("design:type", Number)
], PaymentQrCode.prototype, "weddingId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'bank_name' }),
    __metadata("design:type", String)
], PaymentQrCode.prototype, "bankName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'account_name' }),
    __metadata("design:type", String)
], PaymentQrCode.prototype, "accountName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'account_number', nullable: true }),
    __metadata("design:type", String)
], PaymentQrCode.prototype, "accountNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'qr_image_url', nullable: true }),
    __metadata("design:type", String)
], PaymentQrCode.prototype, "qrImageUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], PaymentQrCode.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_primary', default: false }),
    __metadata("design:type", Boolean)
], PaymentQrCode.prototype, "isPrimary", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], PaymentQrCode.prototype, "createdAt", void 0);
exports.PaymentQrCode = PaymentQrCode = __decorate([
    (0, typeorm_1.Entity)('payment_qr_codes')
], PaymentQrCode);
//# sourceMappingURL=payment-qr-code.entity.js.map