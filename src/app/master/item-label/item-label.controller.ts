import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  Query,
  UseGuards,
  Req,
  HttpStatus,
  HttpCode,
  Res,
} from '@nestjs/common';
import { ItemLabelService } from './item-label.service';
import { CreateItemLabelDto } from './dto/create-item-label.dto';
import { UpdateItemLabelDto } from './dto/update-item-label.dto';
import { ListItemLabelDto } from './dto/list-item-label.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Response } from 'express';

@Controller('api/v1/item-labels')
@UseGuards(JwtAuthGuard)
export class ItemLabelController {
  constructor(private readonly itemLabelService: ItemLabelService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createItemLabelDto: CreateItemLabelDto, @Req() req) {
    const adminId = req.adminId;
    return await this.itemLabelService.create(createItemLabelDto, adminId);
  }

  @Get()
  async findAll(@Req() req) {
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

    const options: ListItemLabelDto = {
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
    return await this.itemLabelService.findAll(options);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req) {
    const adminId = req.adminId;
    return await this.itemLabelService.findOne(+id, adminId);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateItemLabelDto: UpdateItemLabelDto,
    @Req() req,
  ) {
    const adminId = req.adminId;
    return await this.itemLabelService.update(+id, updateItemLabelDto, adminId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string, @Req() req, @Res() res: Response) {
    try {
      const adminId = req.adminId;
      await this.itemLabelService.remove(+id, adminId);
      return res.status(HttpStatus.OK).json({
        message: 'Item label deleted successfully',
      });
    } catch {
      return res.status(500).json({
        message: 'Internal server error',
      });
    }
  }
}
