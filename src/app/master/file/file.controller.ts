import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
  Body,
  Get,
  Param,
  Res,
  Req,
  InternalServerErrorException,
  Delete,
} from '@nestjs/common';
import { FileService } from './file.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { ListFileDto } from './dto/list-file.dto';

@Controller('api/v1/file')
export class FileController {
  constructor(private fileService: FileService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@Req() req, @UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    // For now, using a default adminId if not provided
    // In a real application, you'd get this from JWT token or session
    const defaultAdminId = req.adminId;

    try {
      const savedFile = await this.fileService.create(file, defaultAdminId);

      return {
        message: 'File uploaded successfully',
        file: {
          id: savedFile.id,
          name: savedFile.name,
          path: savedFile.path,
          originalName: file.originalname,
          mimetype: file.mimetype,
          size: file.size,
        },
      };
    } catch (error) {
      throw new BadRequestException('Failed to save file information');
    }
  }

  @Get(':id')
  async getFile(@Param('id') id: string, @Res() res: Response) {
    try {
      await this.fileService.streamPreviewById(+id, res);
    } catch (error) {
      throw new BadRequestException('Failed to get file');
    }
  }

  @Get('')
  async getFiles(@Req() req) {
    try {
      const {
        page,
        limit,
        searchFieldName,
        searchQuery,
        orderByField,
        orderByDirection,
      } = req.query;
      let field = [];
      let query = [];
      if (searchFieldName && searchQuery) {
        field = searchFieldName.toString().split(',');
        query = searchQuery.toString().split(',');
      }

      const options: ListFileDto = {
        paginateOptions: {
          page: Number(page) || 1,
          limit: Number(limit) || 10,
        },
        searchFieldName: field,
        searchQuery: query,
        orderBy: {
          field: orderByField || 'createdAt',
          direction: orderByDirection || 'DESC',
        },
        adminId: req.adminId, // Use domain-based admin_id from middleware
      };
      const files = await this.fileService.getFiles(options);
      return files;
    } catch (error) {
      throw new InternalServerErrorException('Failed to get files');
    }
  }

  @Delete(':id')
  async deleteFile(@Param('id') id: string) {
    try {
      await this.fileService.remove(+id);
      return { message: 'File deleted successfully' };
    } catch (error) {
      throw new BadRequestException('Failed to delete file');
    }
  }
}
