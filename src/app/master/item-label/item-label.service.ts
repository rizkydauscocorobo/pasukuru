import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { CreateItemLabelDto } from './dto/create-item-label.dto';
import { UpdateItemLabelDto } from './dto/update-item-label.dto';
import { ListItemLabelDto } from './dto/list-item-label.dto';
import { ItemLabel } from './entities/item-label.entity';
import { PaginateData } from '../../../types/pagination';

@Injectable()
export class ItemLabelService {
  constructor(
    @InjectRepository(ItemLabel)
    private readonly itemLabelRepository: Repository<ItemLabel>,
  ) {}

  async create(
    createItemLabelDto: CreateItemLabelDto,
    adminId: number,
  ): Promise<ItemLabel> {
    const itemLabel = this.itemLabelRepository.create({
      ...createItemLabelDto,
      adminId,
    });

    return await this.itemLabelRepository.save(itemLabel);
  }

  async findAll(options: ListItemLabelDto): Promise<PaginateData<ItemLabel>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.itemLabelRepository
      .createQueryBuilder('itemLabel')
      .where('itemLabel.adminId = :adminId', { adminId });

    // Add search functionality
    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(
            `itemLabel.${field} LIKE :searchQuery${index}`,
            {
              [`searchQuery${index}`]: `%${searchQuery[index]}%`,
            },
          );
        } else {
          queryBuilder.andWhere(`${field} LIKE :searchQuery${index}`, {
            [`searchQuery${index}`]: `%${searchQuery[index]}%`,
          });
        }
      });
    }

    if (orderBy.field) {
      queryBuilder.orderBy(`itemLabel.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('itemLabel.sort_no', 'ASC');
    }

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

  async findOne(id: number, adminId: number): Promise<ItemLabel> {
    const itemLabel = await this.itemLabelRepository.findOne({
      where: { id, adminId },
    });

    if (!itemLabel) {
      throw new NotFoundException(`Item label with ID ${id} not found`);
    }

    return itemLabel;
  }

  async update(
    id: number,
    updateItemLabelDto: UpdateItemLabelDto,
    adminId: number,
  ): Promise<ItemLabel> {
    const itemLabel = await this.findOne(id, adminId);

    Object.assign(itemLabel, updateItemLabelDto);
    return await this.itemLabelRepository.save(itemLabel);
  }

  async remove(id: number, adminId: number): Promise<void> {
    const itemLabel = await this.findOne(id, adminId);
    await this.itemLabelRepository.softDelete(id);
  }
}
