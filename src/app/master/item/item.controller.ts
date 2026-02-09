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
import { ItemService } from './item.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ListItemDto } from './dto/list-item.dto';
import { CreateSimpleItemDto } from './dto/create-simple-item.dto';
import { BulkDeleteItemsDto } from './dto/bulk-operations.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Item } from './entities/item.entity';
import { Response } from 'express';

@Controller('api/v1/items')
export class ItemController {
  constructor(private readonly itemService: ItemService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() createItemDto: CreateItemDto,
    @Request() req,
  ): Promise<Item> {
    const adminId = req.adminId;
    return this.itemService.create(createItemDto, adminId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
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

    const options: ListItemDto = {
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
    return this.itemService.findAll(options);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string, @Request() req): Promise<Item> {
    const adminId = req.adminId;
    return this.itemService.findOne(+id, adminId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateItemDto: UpdateItemDto,
    @Request() req,
  ): Promise<Item> {
    const adminId = req.adminId;
    return this.itemService.update(Number(id), updateItemDto, adminId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string, @Request() req, @Res() res: Response) {
    try {
      const adminId = req.adminId;
      await this.itemService.remove(+id, adminId);
      return res.status(200).json({
        message: 'Item deleted successfully',
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  @Get('item-page/list')
  async listItemPage(@Query('itemIds') itemIds: string) {
    const items = await this.itemService.listProductPage(
      itemIds.split(',').map(Number),
    );
    return items;
  }

  @Get('item-page/detail/:id')
  async getItemPageDetail(@Param('id') id: string) {
    const item = await this.itemService.getItemPageDetail(+id);
    return item;
  }

  @Post('item-page/detail/price')
  async getItemPageDetailPrice(
    @Body() body: { itemAttributesValuesIds: number[]; itemId: number },
  ) {
    const item = await this.itemService.getPriceInfo(
      body.itemAttributesValuesIds,
      body.itemId,
    );
    return item;
  }

  @Get('variation/:itemId')
  async getListItemVariation(@Param('itemId') itemId: string) {
    const itemVariations = await this.itemService.getListItemVariation(+itemId);
    return itemVariations;
  }

  @Get('status/:itemId')
  async getListItemStatus(@Param('itemId') itemId: string) {
    const itemStatuses = await this.itemService.getListItemStatus(+itemId);
    return itemStatuses;
  }

  @Get('option-value/:itemOptionValueId')
  async getListItemOptionValue(
    @Param('itemOptionValueId') itemOptionValueId: string,
  ) {
    const itemOptionValues =
      await this.itemService.getListItemOptionValue(+itemOptionValueId);
    return itemOptionValues;
  }

  @Post('subscription/cancel/:orderId')
  async cancelSubscription(@Param('orderId') orderId: string) {
    const subscription = await this.itemService.cancelSubscription(+orderId);
    return subscription;
  }
}
