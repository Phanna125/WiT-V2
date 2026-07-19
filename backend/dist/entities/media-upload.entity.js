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
exports.MediaUpload = void 0;
const typeorm_1 = require("typeorm");
let MediaUpload = class MediaUpload {
    id;
    weddingId;
    guestId;
    guestName;
    fileUrl;
    fileType;
    fileSize;
    caption;
    createdAt;
};
exports.MediaUpload = MediaUpload;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MediaUpload.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'wedding_id' }),
    __metadata("design:type", Number)
], MediaUpload.prototype, "weddingId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'guest_id', nullable: true }),
    __metadata("design:type", Number)
], MediaUpload.prototype, "guestId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'guest_name', nullable: true }),
    __metadata("design:type", String)
], MediaUpload.prototype, "guestName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_url' }),
    __metadata("design:type", String)
], MediaUpload.prototype, "fileUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_type', nullable: true }),
    __metadata("design:type", String)
], MediaUpload.prototype, "fileType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_size', type: 'bigint', default: 0 }),
    __metadata("design:type", Number)
], MediaUpload.prototype, "fileSize", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], MediaUpload.prototype, "caption", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], MediaUpload.prototype, "createdAt", void 0);
exports.MediaUpload = MediaUpload = __decorate([
    (0, typeorm_1.Entity)('media_uploads')
], MediaUpload);
//# sourceMappingURL=media-upload.entity.js.map