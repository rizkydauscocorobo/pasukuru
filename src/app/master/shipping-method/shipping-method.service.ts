import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, In } from 'typeorm';
import { CreateShippingMethodDto } from './dto/create-shipping-method.dto';
import { UpdateShippingMethodDto } from './dto/update-shipping-method.dto';
import { ListShippingMethodDto } from './dto/list-shipping-method.dto';
import { ShippingMethod } from './entities/shipping-method.entity';
import { ShippingMethodVariation } from './entities/shipping-method-variation.entity';
import { PaginateData } from 'src/types/pagination';

@Injectable()
export class ShippingMethodService {
  constructor(
    @InjectRepository(ShippingMethod)
    private shippingMethodRepository: Repository<ShippingMethod>,
    @InjectRepository(ShippingMethodVariation)
    private shippingMethodVariationRepository: Repository<ShippingMethodVariation>,
    private dataSource: DataSource,
  ) {}

  async create(
    createShippingMethodDto: CreateShippingMethodDto,
    adminId: number,
  ): Promise<ShippingMethod> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Create shipping method
      const shippingMethod = queryRunner.manager.create(ShippingMethod, {
        ...createShippingMethodDto,
        adminId,
      });
      const savedShippingMethod =
        await queryRunner.manager.save(shippingMethod);

      // Create variations if provided
      if (
        createShippingMethodDto.variations &&
        createShippingMethodDto.variations.length > 0
      ) {
        const variations = createShippingMethodDto.variations.map(
          (variation, index) => {
            return queryRunner.manager.create(ShippingMethodVariation, {
              ...variation,
              adminId,
              shippingMethodId: savedShippingMethod.id,
            });
          },
        );
        await queryRunner.manager.save(variations);
      }

      await queryRunner.commitTransaction();

      // Return the shipping method with variations
      return this.findOne(savedShippingMethod.id, adminId);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(
    options: ListShippingMethodDto,
  ): Promise<PaginateData<ShippingMethod>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.shippingMethodRepository
      .createQueryBuilder('shippingMethod')
      .leftJoinAndSelect('shippingMethod.variations', 'variations')
      .where('shippingMethod.adminId = :adminId', { adminId });

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(
            `shippingMethod.${field} LIKE :searchQuery${index}`,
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
      queryBuilder.orderBy(
        `shippingMethod.${orderBy.field}`,
        orderBy.direction,
      );
    } else {
      queryBuilder.orderBy('shippingMethod.createdAt', 'DESC');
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

  async findOne(id: number, adminId: number): Promise<ShippingMethod> {
    const shippingMethod = await this.shippingMethodRepository.findOne({
      where: { id, adminId },
      relations: ['variations'],
    });

    if (!shippingMethod) {
      throw new NotFoundException(`Shipping method with ID ${id} not found`);
    }

    return shippingMethod;
  }

  async update(
    id: number,
    updateShippingMethodDto: UpdateShippingMethodDto,
    adminId: number,
  ): Promise<ShippingMethod> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Find existing shipping method
      const shippingMethod = await this.findOne(id, adminId);

      // Update shipping method basic info
      const { variations, deletedVariationIds, ...shippingMethodData } =
        updateShippingMethodDto;
      Object.assign(shippingMethod, shippingMethodData);
      await queryRunner.manager.save(shippingMethod);

      // Handle variation deletions
      if (deletedVariationIds && deletedVariationIds.length > 0) {
        await queryRunner.manager.softDelete(ShippingMethodVariation, {
          id: In(deletedVariationIds),
          adminId,
          shippingMethodId: id,
        });
      }

      // Handle variation updates and creations
      if (variations && variations.length > 0) {
        for (const [index, variation] of variations.entries()) {
          if (variation.id) {
            // Update existing variation
            const existingVariation = await queryRunner.manager.findOne(
              ShippingMethodVariation,
              {
                where: { id: variation.id, adminId, shippingMethodId: id },
              },
            );
            if (existingVariation) {
              Object.assign(existingVariation, {
                ...variation,
              });
              await queryRunner.manager.save(existingVariation);
            }
          } else {
            // Create new variation
            const newVariation = queryRunner.manager.create(
              ShippingMethodVariation,
              {
                ...variation,
                adminId,
                shippingMethodId: id,
              },
            );
            await queryRunner.manager.save(newVariation);
          }
        }
      }

      await queryRunner.commitTransaction();

      // Return updated shipping method with variations
      return this.findOne(id, adminId);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async remove(id: number, adminId: number): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Soft delete all variations first
      await queryRunner.manager.softDelete(ShippingMethodVariation, {
        shippingMethodId: id,
        adminId,
      });

      // Soft delete shipping method
      await queryRunner.manager.softDelete(ShippingMethod, { id, adminId });

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findVariationsByShippingMethodId(
    shippingMethodId: number,
    adminId: number,
  ): Promise<ShippingMethodVariation[]> {
    return this.shippingMethodVariationRepository.find({
      where: { shippingMethodId, adminId, isEnabled: true },
    });
  }

  async findPublicShippingMethod(id: number): Promise<ShippingMethod> {
    return this.shippingMethodRepository.findOne({
      where: { id, isEnabled: true },
      relations: ['variations'],
    });
  }

  async findListShippingVariationByVariationId(
    variationId: number,
  ): Promise<ShippingMethodVariation[]> {
    const shippingMethodVariation =
      await this.shippingMethodVariationRepository.findOne({
        where: { id: variationId, isEnabled: true },
      });
    const shippingMethodId = shippingMethodVariation?.shippingMethodId;
    if (!shippingMethodId) {
      throw new NotFoundException(
        `Shipping method variation with ID ${variationId} not found`,
      );
    }

    const shippingMethodVariations =
      await this.shippingMethodVariationRepository.find({
        where: { shippingMethodId, isEnabled: true },
      });
    return shippingMethodVariations;
  }
}
