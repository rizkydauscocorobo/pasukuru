import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attribute } from './entities/attribute.entity';
import { CreateAttributeDto } from './dto/create-attribute.dto';
import { UpdateAttributeDto } from './dto/update-attribute.dto';
import { ListItemDto } from '../item/dto/list-item.dto';

@Injectable()
export class AttributeService {
    constructor(
        @InjectRepository(Attribute)
        private readonly attributeRepository: Repository<Attribute>,
    ) { }

    async create(createAttributeDto: CreateAttributeDto, adminId: number) {
        const attribute = this.attributeRepository.create({
            ...createAttributeDto,
            adminId,
        });
        return await this.attributeRepository.save(attribute);
    }

    async findAll(listItemDto: ListItemDto) {
        const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
            listItemDto;

        const queryBuilder = this.attributeRepository.createQueryBuilder('attribute');
        queryBuilder.where('attribute.adminId = :adminId', { adminId });

        if (searchFieldName && searchQuery && searchFieldName.length > 0) {
            searchFieldName.forEach((field, index) => {
                if (field === 'name') {
                    queryBuilder.andWhere(`attribute.name LIKE :searchQuery${index}`, {
                        [`searchQuery${index}`]: `%${searchQuery[index]}%`,
                    });
                }
            });
        }

        if (orderBy) {
            queryBuilder.orderBy(`attribute.${orderBy.field}`, orderBy.direction);
        } else {
            queryBuilder.orderBy('attribute.createdAt', 'DESC');
        }

        if (paginateOptions.limit && paginateOptions.page) {
            queryBuilder
                .take(paginateOptions.limit)
                .skip((paginateOptions.page - 1) * paginateOptions.limit);
        }

        const [items, total] = await queryBuilder.getManyAndCount();

        return {
            items,
            total,
            limit: paginateOptions.limit,
            page: paginateOptions.page,
            last_page: Math.ceil(total / paginateOptions.limit),
        };
    }

    async findOne(id: number, adminId: number) {
        const attribute = await this.attributeRepository.findOne({
            where: { id, adminId },
        });
        if (!attribute) {
            throw new NotFoundException(`Attribute with ID ${id} not found`);
        }
        return attribute;
    }

    async update(id: number, updateAttributeDto: UpdateAttributeDto, adminId: number) {
        const attribute = await this.findOne(id, adminId);
        Object.assign(attribute, updateAttributeDto);
        return await this.attributeRepository.save(attribute);
    }

    async remove(id: number, adminId: number) {
        const attribute = await this.findOne(id, adminId);
        return await this.attributeRepository.softRemove(attribute);
    }
}
