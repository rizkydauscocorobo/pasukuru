import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';
import { ListCategoryDto } from './dto/list-category.dto';
import { PaginateData } from 'src/types/pagination';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async create(
    createCategoryDto: CreateCategoryDto,
    adminId: number,
  ): Promise<Category> {
    const category = await this.categoryRepository.save({
      ...createCategoryDto,
      adminId,
    });

    return this.categoryRepository.save(category);
  }

  async findAll(options: ListCategoryDto): Promise<PaginateData<Category>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.categoryRepository
      .createQueryBuilder('category')
      .where('category.adminId = :adminId', { adminId });

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`category.${field} LIKE :searchQuery${index}`, {
            [`searchQuery${index}`]: `%${searchQuery[index]}%`,
          });
        } else {
          queryBuilder.andWhere(`${field} LIKE :searchQuery${index}`, {
            [`searchQuery${index}`]: `%${searchQuery[index]}%`,
          });
        }
      });
    }

    if (orderBy.field) {
      queryBuilder.orderBy(`category.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('category.sort_no', 'ASC');
    }

    queryBuilder
      .leftJoinAndSelect('category.itemCategories', 'itemCategories')
      .leftJoinAndSelect('itemCategories.item', 'item');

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

  async findOne(id: number, adminId: number): Promise<Category> {
    const category = await this.categoryRepository.findOne({
      where: { id, adminId, isEnabled: true },
    });

    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    return category;
  }

  async update(
    id: number,
    updateCategoryDto: UpdateCategoryDto,
    adminId: number,
  ): Promise<Category> {
    const category = await this.findOne(id, adminId);

    Object.assign(category, updateCategoryDto);
    return this.categoryRepository.save(category);
  }

  async remove(id: number, adminId: number): Promise<void> {
    const category = await this.findOne(id, adminId);
    await this.categoryRepository.softDelete(id);
  }

  async findByUid(uid: string, adminId: number): Promise<Category> {
    const category = await this.categoryRepository.findOne({
      where: { adminId, isEnabled: true },
    });

    if (!category) {
      throw new NotFoundException(`Category with UID ${uid} not found`);
    }

    return category;
  }

  async updateSortOrder(categoryIds: number[], adminId: number): Promise<void> {
    for (let i = 0; i < categoryIds.length; i++) {
      await this.categoryRepository.update(
        { id: categoryIds[i], adminId },
        { sortNo: i + 1 },
      );
    }
  }
}
