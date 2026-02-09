import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { File } from './entities/file.entity';
import { Response } from 'express';
import { createReadStream, existsSync, unlink } from 'fs';
import { extname, isAbsolute, join, resolve } from 'path';
import { ListFileDto } from './dto/list-file.dto';
import { PaginateData } from 'src/types/pagination';

@Injectable()
export class FileService {
  constructor(
    @InjectRepository(File)
    private fileRepository: Repository<File>,
  ) {}

  async create(file: Express.Multer.File, adminId: number): Promise<File> {
    const fileEntity = this.fileRepository.create({
      adminId,
      name: file.originalname,
      path: file.path,
      size: this.formatFileSize(file.size),
      extension: file.mimetype.split('/')[1],
    });

    return await this.fileRepository.save(fileEntity);
  }

  async createDataOnly(data: {
    name: string;
    path: string;
    adminId: number;
  }): Promise<File> {
    const fileEntity = this.fileRepository.create(data);
    return await this.fileRepository.save(fileEntity);
  }

  async findOne(id: number): Promise<File | null> {
    return await this.fileRepository.findOne({
      where: { id, isEnabled: true },
    });
  }

  async findByAdminId(adminId: number): Promise<File[]> {
    return await this.fileRepository.find({
      where: { adminId, isEnabled: true },
      order: { createdAt: 'DESC' },
    });
  }

  async remove(id: number): Promise<File> {
    const file = await this.findOne(id);
    if (!file) {
      throw new NotFoundException('File not found');
    }
    await this.fileRepository.softDelete(id);
    await unlink(join(process.cwd(), file.path), (err) => {
      if (err) {
        throw new BadRequestException('Failed to delete file');
      }
    });
    return file;
  }

  async preview(id: number): Promise<File> {
    return await this.fileRepository.findOne({
      where: { id, isEnabled: true },
    });
  }

  async streamPreviewById(id: number, res: Response): Promise<void> {
    const entity = await this.preview(id);
    if (!entity) {
      throw new NotFoundException('File not found');
    }

    console.log('entity', entity);
    console.log('path', entity.path);

    const storedPath = entity.path;
    const absolutePath = isAbsolute(storedPath)
      ? storedPath
      : resolve(join(process.cwd(), storedPath));

    if (!existsSync(absolutePath)) {
      throw new NotFoundException('File content missing on disk');
    }

    const extension = extname(absolutePath).toLowerCase();
    const mimeType = this.getMimeTypeFromExtension(extension);

    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Disposition', `inline; filename="${entity.name}"`);

    const stream = createReadStream(absolutePath);
    stream.on('error', () => {
      throw new NotFoundException('Unable to read file');
    });
    stream.pipe(res);
  }

  async getFiles(options: ListFileDto): Promise<PaginateData<File>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.fileRepository
      .createQueryBuilder('file')
      .where('file.adminId = :adminId', { adminId });

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`file.${field} LIKE :searchQuery${index}`, {
            [`searchQuery${index}`]: `%${searchQuery[index]}%`,
          });
        }
      });
    }

    if (orderBy.field) {
      queryBuilder.orderBy(`file.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('file.createdAt', 'DESC');
    }

    if (
      typeof paginateOptions.limit === 'string' &&
      paginateOptions.limit === 'all'
    ) {
      const data = await queryBuilder.getMany();
      const total = data.length;
      return {
        data,
        totalData: total,
        currentPage: paginateOptions.page,
        limit: paginateOptions.limit,
        totalPages: 1,
      };
    } else {
      const [data, total] = await queryBuilder
        .skip(paginateOptions.limit * (paginateOptions.page - 1))
        .take(paginateOptions.limit)
        .getManyAndCount();
      const totalPages = Math.ceil(total / paginateOptions.limit);
      return {
        data,
        totalData: total,
        currentPage: paginateOptions.page,
        limit: paginateOptions.limit,
        totalPages,
      };
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  }

  getMimeTypeFromExtension(ext: string): string {
    switch (ext) {
      case '.jpg':
      case '.jpeg':
        return 'image/jpeg';
      case '.png':
        return 'image/png';
      case '.gif':
        return 'image/gif';
      case '.webp':
        return 'image/webp';
      case '.pdf':
        return 'application/pdf';
      case '.txt':
        return 'text/plain; charset=utf-8';
      case '.doc':
        return 'application/msword';
      case '.docx':
        return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      default:
        return 'application/octet-stream';
    }
  }
}
