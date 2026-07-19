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
exports.MediaController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const wedding_service_1 = require("../wedding/wedding.service");
const file_storage_service_1 = require("./file-storage.service");
let MediaController = class MediaController {
    weddingService;
    fileStorageService;
    constructor(weddingService, fileStorageService) {
        this.weddingService = weddingService;
        this.fileStorageService = fileStorageService;
    }
    async uploadAudio(weddingId, file, guestName, guestId, duration) {
        const fileUrl = await this.fileStorageService.storeFile(file, `audio/${weddingId}`);
        return this.weddingService.saveAudioGuestbook({
            weddingId,
            guestId: guestId ? parseInt(guestId, 10) : undefined,
            guestName: guestName || undefined,
            fileUrl,
            durationSeconds: duration ? parseInt(duration, 10) : 0,
        });
    }
    async getAudioGuestbook(weddingId) {
        return this.weddingService.getAudioGuestbook(weddingId);
    }
    async uploadMedia(weddingId, file, guestName, guestId, caption) {
        const fileUrl = await this.fileStorageService.storeFile(file, `media/${weddingId}`);
        return this.weddingService.saveMediaUpload({
            weddingId,
            guestId: guestId ? parseInt(guestId, 10) : undefined,
            guestName: guestName || undefined,
            fileUrl,
            fileType: file.mimetype,
            fileSize: file.size,
            caption: caption || undefined,
        });
    }
    async getMedia(weddingId) {
        return this.weddingService.getMediaUploads(weddingId);
    }
};
exports.MediaController = MediaController;
__decorate([
    (0, common_1.Post)('audio'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', { limits: { fileSize: 50 * 1024 * 1024 } })),
    __param(0, (0, common_1.Param)('weddingId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Query)('guestName')),
    __param(3, (0, common_1.Query)('guestId')),
    __param(4, (0, common_1.Query)('duration')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, String, String, String]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "uploadAudio", null);
__decorate([
    (0, common_1.Get)('audio'),
    __param(0, (0, common_1.Param)('weddingId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "getAudioGuestbook", null);
__decorate([
    (0, common_1.Post)('media'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', { limits: { fileSize: 50 * 1024 * 1024 } })),
    __param(0, (0, common_1.Param)('weddingId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Query)('guestName')),
    __param(3, (0, common_1.Query)('guestId')),
    __param(4, (0, common_1.Query)('caption')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, String, String, String]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "uploadMedia", null);
__decorate([
    (0, common_1.Get)('media'),
    __param(0, (0, common_1.Param)('weddingId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "getMedia", null);
exports.MediaController = MediaController = __decorate([
    (0, common_1.Controller)('api/weddings/:weddingId'),
    __metadata("design:paramtypes", [wedding_service_1.WeddingService,
        file_storage_service_1.FileStorageService])
], MediaController);
//# sourceMappingURL=media.controller.js.map