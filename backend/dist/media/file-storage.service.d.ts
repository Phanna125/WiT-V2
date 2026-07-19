import { ConfigService } from '@nestjs/config';
export declare class FileStorageService {
    private readonly configService;
    private readonly uploadDir;
    constructor(configService: ConfigService);
    storeFile(file: Express.Multer.File, subDir: string): Promise<string>;
}
