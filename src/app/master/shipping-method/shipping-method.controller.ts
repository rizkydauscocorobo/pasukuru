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
import { ShippingMethodService } from './shipping-method.service';
import { CreateShippingMethodDto } from './dto/create-shipping-method.dto';
import { UpdateShippingMethodDto } from './dto/update-shipping-method.dto';
import { ListShippingMethodDto } from './dto/list-shipping-method.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ShippingMethod } from './entities/shipping-method.entity';
import { Response } from 'express';

@Controller('api/v1/shipping-methods')
export class ShippingMethodController {
  constructor(private readonly shippingMethodService: ShippingMethodService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() createShippingMethodDto: CreateShippingMethodDto,
    @Request() req,
  ): Promise<ShippingMethod> {
    const adminId = req.adminId;
    return this.shippingMethodService.create(createShippingMethodDto, adminId);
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

    const options: ListShippingMethodDto = {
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
    return this.shippingMethodService.findAll(options);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(
    @Param('id') id: string,
    @Request() req,
  ): Promise<ShippingMethod> {
    const adminId = req.adminId;
    return this.shippingMethodService.findOne(+id, adminId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateShippingMethodDto: UpdateShippingMethodDto,
    @Request() req,
  ): Promise<ShippingMethod> {
    const adminId = req.adminId;
    return this.shippingMethodService.update(
      +id,
      updateShippingMethodDto,
      adminId,
    );
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string, @Request() req, @Res() res: Response) {
    try {
      const adminId = req.adminId;
      await this.shippingMethodService.remove(+id, adminId);
      return res.status(200).json({
        message: 'Shipping method deleted successfully',
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  @Get(':id/variations')
  async getVariations(@Param('id') id: string, @Request() req) {
    const adminId = req.adminId;
    return this.shippingMethodService.findVariationsByShippingMethodId(
      +id,
      adminId,
    );
  }

  @Get(':id/public')
  async getPublicShippingMethod(@Param('id') id: string) {
    return this.shippingMethodService.findPublicShippingMethod(+id);
  }

  @Get('variation/:id')
  async getShippingVariationByVariationId(@Param('id') id: string) {
    return this.shippingMethodService.findListShippingVariationByVariationId(
      +id,
    );
  }
}
