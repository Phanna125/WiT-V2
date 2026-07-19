import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class FileStorageService {
  private readonly uploadDir: string;

  constructor(private readonly configService: ConfigService) {
    this.uploadDir = this.configService.get<string>('UPLOAD_DIR', './uploads');
  }

  async storeFile(
    file: Express.Multer.File,
    subDir: string,
  ): Promise<string> {
    const uploadPath = path.resolve(this.uploadDir, subDir);
    fs.mkdirSync(uploadPath, { recursive: true });

    const originalName = file.originalname;
    let extension = '';
    if (originalName && originalName.includes('.')) {
      extension = originalName.substring(originalName.lastIndexOf('.'));
    }

    const fileName = uuidv4() + extension;
    const targetPath = path.join(uploadPath, fileName);
    fs.writeFileSync(targetPath, file.buffer);

    return `/uploads/${subDir}/${fileName}`;
  }
}
