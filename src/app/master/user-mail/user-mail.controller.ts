import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  Request,
  Res,
} from '@nestjs/common';
import { UserMailService } from './user-mail.service';
import { CreateUserMailDto } from './dto/create-user-mail.dto';
import { UpdateUserMailDto } from './dto/update-user-mail.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Response } from 'express';
import { ListUserMailDto } from './dto/list-user-mail.dto';
import { UserMail } from './entities/user-mail.entity';

@Controller('api/v1/user-mails')
@UseGuards(JwtAuthGuard)
export class UserMailController {
  constructor(private readonly userMailService: UserMailService) {}

  @Post()
  async create(
    @Body() createUserMailDto: CreateUserMailDto,
    @Request() req,
  ): Promise<UserMail> {
    const adminId = req.adminId;
    return this.userMailService.create(createUserMailDto, adminId);
  }

  @Get()
  async findAll(@Request() req) {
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

    const options: ListUserMailDto = {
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
      adminId: req.adminId,
    };
    return this.userMailService.findAll(options);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req): Promise<UserMail> {
    const adminId = req.adminId;
    return this.userMailService.findOne(+id, adminId);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUserMailDto: UpdateUserMailDto,
    @Request() req,
  ): Promise<UserMail> {
    const adminId = req.adminId;
    return this.userMailService.update(+id, updateUserMailDto, adminId);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req, @Res() res: Response) {
    try {
      const adminId = req.adminId;
      await this.userMailService.remove(+id, adminId);
      return res.status(200).json({ message: 'UserMail deleted successfully' });
    } catch (error) {
      return res
        .status(500)
        .json({ message: 'Internal server error', error: error.message });
    }
  }
}
