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
  Query,
  Res,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { User } from '../../auth/entities/user.entity';
import { ListUserDTO } from './dto/list-user.dto';
import { Response } from 'express';

@Controller('api/v1/users')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async create(
    @Body() createUserDto: CreateUserDto,
    @Request() req,
  ): Promise<User> {
    const adminId = req.adminId;
    return this.userService.create(createUserDto, adminId);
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

    const options: ListUserDTO = {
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
    return this.userService.findAll(options);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req): Promise<User> {
    const adminId = req.adminId;
    return this.userService.findOne(+id, adminId);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Request() req,
  ): Promise<User> {
    const adminId = req.adminId;
    return this.userService.update(+id, updateUserDto, adminId);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req, @Res() res: Response) {
    try {
      const adminId = req.adminId;
      await this.userService.remove(+id, adminId);
      return res.status(200).json({
        message: 'User deleted successfully',
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  @Post("promote/:userId")
  async promote(@Param('userId') userId: string, @Request() req) {
    const adminId = req.adminId;
    return this.userService.promote(+userId, adminId);
  }
}
