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
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Category } from './entities/category.entity';
import { ListCategoryDto } from './dto/list-category.dto';
import { Response } from 'express';

@Controller('api/v1/categories')
@UseGuards(JwtAuthGuard)
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) { }

  @Post()
  async create(
    @Body() createCategoryDto: CreateCategoryDto,
    @Request() req,
  ): Promise<Category> {
    const adminId = req.headers.adminId || req.adminId; // Use domain-based admin_id from middleware
    return this.categoryService.create(createCategoryDto, adminId);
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

    const options: ListCategoryDto = {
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
    return this.categoryService.findAll(options);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req): Promise<Category> {
    const adminId = req.adminId; // Use domain-based admin_id from middleware
    return this.categoryService.findOne(+id, adminId);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
    @Request() req,
  ): Promise<Category> {
    const adminId = req.adminId; // Use domain-based admin_id from middleware
    return this.categoryService.update(+id, updateCategoryDto, adminId);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req, @Res() res: Response) {
    try {
      const adminId = req.adminId; // Use domain-based admin_id from middleware
      await this.categoryService.remove(+id, adminId);
      return res.status(200).json({
        message: 'Category deleted successfully',
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
  }
}
