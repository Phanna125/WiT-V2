"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentQrModule = void 0;
const common_1 = require("@nestjs/common");
const wedding_module_1 = require("../wedding/wedding.module");
const payment_qr_controller_1 = require("./payment-qr.controller");
let PaymentQrModule = class PaymentQrModule {
};
exports.PaymentQrModule = PaymentQrModule;
exports.PaymentQrModule = PaymentQrModule = __decorate([
    (0, common_1.Module)({
        imports: [wedding_module_1.WeddingModule],
        controllers: [payment_qr_controller_1.PaymentQrController],
    })
], PaymentQrModule);
//# sourceMappingURL=payment-qr.module.js.map