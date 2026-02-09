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
import { Response } from 'express';
import { UserGroupService } from './user-group.service';
import { CreateUserGroupDto } from './dto/create-user-group.dto';
import { UpdateUserGroupDto } from './dto/update-user-group.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@Controller('api/v1/user-group')
@UseGuards(JwtAuthGuard)
export class UserGroupController {
  constructor(private readonly userGroupService: UserGroupService) {}

  @Post()
  create(@Body() createUserGroupDto: CreateUserGroupDto, @Request() req) {
    return this.userGroupService.create(createUserGroupDto, req.adminId);
  }

  @Get()
  findAll(@Request() req) {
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

    const options = {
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
    return this.userGroupService.findAll(options);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req) {
    return this.userGroupService.findOne(+id, req.adminId);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateUserGroupDto: UpdateUserGroupDto,
    @Request() req,
  ) {
    return this.userGroupService.update(+id, updateUserGroupDto, req.adminId);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req, @Res() res: Response) {
    try {
      await this.userGroupService.remove(+id, req.adminId);
      return res.status(200).json({
        message: 'User group deleted successfully',
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
  }
}
