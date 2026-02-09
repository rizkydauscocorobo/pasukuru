import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, In, LessThan, Between } from 'typeorm';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ListItemDto } from './dto/list-item.dto';
import { CreateSimpleItemDto } from './dto/create-simple-item.dto';
import { BulkDeleteItemsDto } from './dto/bulk-operations.dto';
import { Item } from './entities/item.entity';
import { ItemVariation } from './entities/item-variation.entity';
import { ItemVariationImage } from './entities/item-variation-image.entity';
import { ItemVariationProfit } from './entities/item-variation-profit.entity';
import { ItemVariationItemAttributeValue } from './entities/item-variation-item-attribute-value.entity';
import { ItemAttribute } from './entities/item-attribute.entity';
import { ItemAttributeValue } from './entities/item-attribute-value.entity';
import { ItemCategory } from './entities/item-category.entity';
import { ItemItemLabel } from './entities/item-item-label.entity';
import { ItemUserVoice } from './entities/item-user-voice.entity';
import { PaginateData } from 'src/types/pagination';
import { ItemOption } from './entities/item-option.entity';
import { ItemOptionValue } from './entities/item-option-value.entity';
import { ItemStatus } from './entities/item-status.entity';
import { ItemUserSubscribed } from './entities/item-user-subscribed.entity';
import { AttachSubscriptionDto } from './dto/attach-subscription.dto';
import { ItemSubscriptionStatusEnum } from './enums/item-subscription-status-enum';
import { Attribute } from '../attribute/entities/attribute.entity';

@Injectable()
export class ItemService {
  constructor(
    @InjectRepository(Item)
    private itemRepository: Repository<Item>,
    @InjectRepository(ItemVariation)
    private itemVariationRepository: Repository<ItemVariation>,
    @InjectRepository(ItemVariationImage)
    private itemVariationImageRepository: Repository<ItemVariationImage>,
    @InjectRepository(ItemVariationProfit)
    private itemVariationProfitRepository: Repository<ItemVariationProfit>,
    @InjectRepository(ItemVariationItemAttributeValue)
    private itemVariationItemAttributeValueRepository: Repository<ItemVariationItemAttributeValue>,
    @InjectRepository(ItemAttribute)
    private itemAttributeRepository: Repository<ItemAttribute>,
    @InjectRepository(ItemAttributeValue)
    private itemAttributeValueRepository: Repository<ItemAttributeValue>,
    @InjectRepository(ItemCategory)
    private itemCategoryRepository: Repository<ItemCategory>,
    @InjectRepository(ItemItemLabel)
    private itemItemLabelRepository: Repository<ItemItemLabel>,
    @InjectRepository(ItemUserVoice)
    private itemUserVoiceRepository: Repository<ItemUserVoice>,
    @InjectRepository(ItemOption)
    private itemOptionRepository: Repository<ItemOption>,
    @InjectRepository(ItemOptionValue)
    private itemOptionValueRepository: Repository<ItemOptionValue>,
    @InjectRepository(ItemUserSubscribed)
    private itemUserSubscribedRepository: Repository<ItemUserSubscribed>,
    @InjectRepository(ItemStatus)
    private itemStatusRepository: Repository<ItemStatus>,
    @InjectRepository(Attribute)
    private attributeRepository: Repository<Attribute>,
    private dataSource: DataSource,
  ) { }

  async create(createItemDto: CreateItemDto, adminId: number): Promise<Item> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Create the main item
      const item = await queryRunner.manager.save(Item, {
        ...createItemDto,
        adminId,
      });

      // Create attributes and attribute values if provided
      const attributeValuesGroups: ItemAttributeValue[][] = [];
      const attributeValueMap = new Map<string, number>();

      if (createItemDto.is_variation) {
        if (
          createItemDto.itemAttributes &&
          createItemDto.itemAttributes.length > 0
        ) {
          for (const attributeDto of createItemDto.itemAttributes) {
            // Find or Create Master Attribute
            let masterAttribute = await queryRunner.manager.findOne(Attribute, {
              where: { name: attributeDto.name, adminId },
            });

            if (!masterAttribute) {
              masterAttribute = await queryRunner.manager.save(Attribute, {
                name: attributeDto.name,
                adminId,
                is_enabled: true,
              });
            }

            const attribute = await queryRunner.manager.save(ItemAttribute, {
              name: attributeDto.name,
              itemId: item.id,
              adminId,
              attributeId: masterAttribute.id,
            });

            const currentAttributeValues: ItemAttributeValue[] = [];
            if (
              attributeDto.itemAttributeValues &&
              attributeDto.itemAttributeValues.length > 0
            ) {
              for (const valueDto of attributeDto.itemAttributeValues) {
                const attributeValue = await queryRunner.manager.save(
                  ItemAttributeValue,
                  {
                    ...valueDto,
                    itemAttributeId: attribute.id,
                    adminId,
                  },
                );
                currentAttributeValues.push(attributeValue);
                // Map attributeName:valueName -> ID
                attributeValueMap.set(
                  `${attributeDto.name}:${valueDto.name}`,
                  attributeValue.id,
                );
              }
            }

            if (currentAttributeValues.length > 0) {
              attributeValuesGroups.push(currentAttributeValues);
            }
          }
        }
      }

      // Create manually provided variations
      if (
        createItemDto.itemVariations &&
        createItemDto.itemVariations.length > 0
      ) {
        for (const variationDto of createItemDto.itemVariations) {
          const variation = await queryRunner.manager.save(ItemVariation, {
            ...variationDto,
            itemId: item.id,
            adminId,
          });

          // Create variation images
          if (
            variationDto.itemVariationImages &&
            variationDto.itemVariationImages.length > 0
          ) {
            for (const imageDto of variationDto.itemVariationImages) {
              await queryRunner.manager.save(ItemVariationImage, {
                ...imageDto,
                itemVariationId: variation.id,
                adminId,
              });
            }
          }

          // Create variation profits
          if (
            variationDto.itemVariationProfits &&
            variationDto.itemVariationProfits.length > 0
          ) {
            for (const profitDto of variationDto.itemVariationProfits) {
              await queryRunner.manager.save(ItemVariationProfit, {
                ...profitDto,
                itemVariationId: variation.id,
                adminId,
              });
            }
          }
          // Ensure two default profits (levels 0 and 1)
          await queryRunner.manager.save(ItemVariationProfit, {
            itemVariationId: variation.id,
            adminId,
            profit_target_level: 0,
            profit_rate: null,
            profit_fixed: null,
            is_enabled: true,
          });
          await queryRunner.manager.save(ItemVariationProfit, {
            itemVariationId: variation.id,
            adminId,
            profit_target_level: 1,
            profit_rate: null,
            profit_fixed: null,
            is_enabled: true,
          });

          // Link variation to attribute values
          const attributeValueIdsToLink: number[] = [];

          if (variationDto.attributeValueIds) {
            attributeValueIdsToLink.push(...variationDto.attributeValueIds);
          }

          if (variationDto.attributeValues) {
            for (const attrVal of variationDto.attributeValues) {
              const key = `${attrVal.attributeName}:${attrVal.valueName}`;
              const id = attributeValueMap.get(key);
              if (id) {
                attributeValueIdsToLink.push(id);
              }
            }
          }

          if (attributeValueIdsToLink.length > 0) {
            for (const attributeValueId of attributeValueIdsToLink) {
              await queryRunner.manager.save(ItemVariationItemAttributeValue, {
                itemVariationId: variation.id,
                itemAttributeValueId: attributeValueId,
                adminId,
              });
            }
          }
        }
      } else if (createItemDto.is_variation) {
        // Auto-generate variations as Cartesian product ONLY if no variations provided
        if (attributeValuesGroups.length > 0) {
          // Build combinations picking exactly one value per attribute
          const combinations: ItemAttributeValue[][] =
            attributeValuesGroups.reduce(
              (acc: ItemAttributeValue[][], values: ItemAttributeValue[]) => {
                if (acc.length === 0) return values.map((v) => [v]);
                const next: ItemAttributeValue[][] = [];
                for (const combo of acc) {
                  for (const v of values) {
                    next.push([...combo, v]);
                  }
                }
                return next;
              },
              [],
            );

          for (const combo of combinations) {
            const variationName = combo.map((v) => v.name).join(' / ');
            const variation = await queryRunner.manager.save(ItemVariation, {
              itemId: item.id,
              adminId,
              name: variationName,
              price: 0,
              initial_price: 0,
              cost: 0,
            });

            for (const value of combo) {
              await queryRunner.manager.save(ItemVariationItemAttributeValue, {
                itemVariationId: variation.id,
                itemAttributeValueId: value.id,
                adminId,
              });
            }

            // Create two default profits (levels 0 and 1) for each generated variation
            if (createItemDto.profit_level_count) {
              for (
                let index = 0;
                index <= createItemDto.profit_level_count;
                index++
              ) {
                await queryRunner.manager.save(ItemVariationProfit, {
                  itemVariationId: variation.id,
                  adminId,
                  profit_target_level: index,
                  profit_rate: null,
                  profit_fixed: null,
                  is_enabled: true,
                });
              }
            }
          }
        }
      } else {
        const variationName = 'バリエーション';
        const variation = await queryRunner.manager.save(ItemVariation, {
          itemId: item.id,
          adminId,
          name: variationName,
          price: 0,
          initial_price: 0,
          cost: 0,
        });

        if (createItemDto.profit_level_count) {
          for (
            let index = 0;
            index <= createItemDto.profit_level_count;
            index++
          ) {
            await queryRunner.manager.save(ItemVariationProfit, {
              itemVariationId: variation.id,
              adminId,
              profit_target_level: index,
              profit_rate: null,
              profit_fixed: null,
              is_enabled: true,
            });
          }
        }
      }

      // Create categories if provided
      if (
        createItemDto.itemCategories &&
        createItemDto.itemCategories.length > 0
      ) {
        for (const categoryDto of createItemDto.itemCategories) {
          await queryRunner.manager.save(ItemCategory, {
            ...categoryDto,
            itemId: item.id,
            adminId,
          });
        }
      }

      // Create labels if provided
      if (
        createItemDto.itemItemLabels &&
        createItemDto.itemItemLabels.length > 0
      ) {
        for (const labelDto of createItemDto.itemItemLabels) {
          await queryRunner.manager.save(ItemItemLabel, {
            ...labelDto,
            itemId: item.id,
            adminId,
          });
        }
      }

      // Create user voices if provided
      if (
        createItemDto.itemUserVoices &&
        createItemDto.itemUserVoices.length > 0
      ) {
        for (const userVoiceDto of createItemDto.itemUserVoices) {
          await queryRunner.manager.save(ItemUserVoice, {
            ...userVoiceDto,
            itemId: item.id,
            adminId,
          });
        }
      }

      // create statuses if provided
      if (createItemDto.itemStatuses && createItemDto.itemStatuses.length > 0) {
        for (const statusDto of createItemDto.itemStatuses) {
          await queryRunner.manager.save(ItemStatus, {
            ...statusDto,
            itemId: item.id,
            adminId,
          });
        }
      }

      // Create options if provided
      if (createItemDto.itemOptions && createItemDto.itemOptions.length > 0) {
        for (const optionDto of createItemDto.itemOptions) {
          const option = await queryRunner.manager.save(ItemOption, {
            ...optionDto,
            itemId: item.id,
            adminId,
          });

          // Create option values
          if (
            optionDto.itemOptionValues &&
            optionDto.itemOptionValues.length > 0
          ) {
            for (const valueDto of optionDto.itemOptionValues) {
              await queryRunner.manager.save(ItemOptionValue, {
                ...valueDto,
                itemOptionId: option.id,
                adminId,
              });
            }
          }
        }
      }

      if (
        createItemDto.itemUserVoices &&
        createItemDto.itemUserVoices.length > 0
      ) {
        for (const userVoiceDto of createItemDto.itemUserVoices) {
          await queryRunner.manager.save(ItemUserVoice, {
            ...userVoiceDto,
            itemId: item.id,
            adminId,
          });
        }
      }

      await queryRunner.commitTransaction();
      return this.findOne(item.id, adminId);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(
    options: ListItemDto,
  ): Promise<
    PaginateData<Item & { productThumbnailId?: number; productPrice?: number }>
  > {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.itemRepository
      .createQueryBuilder('item')
      .where('item.adminId = :adminId', { adminId })
      .leftJoinAndSelect('item.itemVariations', 'itemVariation')
      .leftJoinAndSelect(
        'itemVariation.itemVariationImages',
        'itemVariationImage',
      )
      .leftJoinAndSelect('item.itemCategories', 'itemCategory')
      .leftJoinAndSelect('itemCategory.category', 'category')
      .leftJoinAndSelect('item.itemAttributes', 'itemAttribute')
      .leftJoinAndSelect('itemAttribute.attribute', 'attribute');

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`item.${field} LIKE :searchQuery${index}`, {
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
      queryBuilder.orderBy(`item.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('item.sort_no', 'ASC');
    }

    const [data, total] = await queryBuilder
      .skip(paginateOptions.limit * (paginateOptions.page - 1))
      .take(paginateOptions.limit)
      .getManyAndCount();
    const finalData = data.map((item) => {
      const { itemVariations, ...rest } = item;
      return {
        ...rest,
        itemVariations,
        productThumbnailId:
          itemVariations?.[0]?.itemVariationImages?.[0]?.fileId,
        productPrice: itemVariations?.[0]?.price,
      };
    });

    const totalPages = Math.ceil(total / paginateOptions.limit);
    return {
      data: finalData as (Item & {
        productThumbnailId?: number;
        productPrice?: number;
      })[],
      totalData: total,
      currentPage: paginateOptions.page,
      limit: paginateOptions.limit,
      totalPages,
    };
  }

  async findOne(id: number, adminId: number): Promise<Item> {
    const item = await this.itemRepository.findOne({
      where: { id, adminId, is_enabled: true },
      relations: [
        'itemVariations',
        'itemVariations.itemVariationImages',
        'itemVariations.itemVariationProfits',
        'itemVariations.itemVariationItemAttributeValues',
        'itemVariations.itemVariationItemAttributeValues.itemAttributeValue',
        'itemVariations.itemVariationItemAttributeValues.itemAttributeValue.itemAttribute',
        'itemAttributes',
        'itemAttributes.itemAttributeValues',
        'itemAttributes.attribute',
        'itemCategories',
        'itemCategories.category',
        'itemItemLabels',
        'itemItemLabels.itemLabel',
        'itemUserVoices',
        'itemOptions',
        'itemOptions.itemOptionValues',
        'itemStatuses',
        'shippingMethod',
        'shippingMethod.variations',
      ],
    });

    if (!item) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }

    return item;
  }

  async update(
    id: number,
    updateItemDto: UpdateItemDto,
    adminId: number,
  ): Promise<Item> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const item = await queryRunner.manager.findOne(Item, {
        where: { id, adminId, is_enabled: true },
        relations: ['itemOptions'],
      });
      const existstingProfitLevelCount = item.profit_level_count;
      const existstingIsVariation = item.is_variation;
      if (!item) {
        throw new NotFoundException(`Item with ID ${id} not found`);
      }

      // Update basic item properties
      const {
        itemVariations,
        itemAttributes,
        itemCategories,
        itemItemLabels,
        itemUserVoices,
        itemOptions,
        variations,
        attributes,
        categories,
        labels,
        userVoices,
        options,
        itemStatuses,
        ...basicItemFields
      } = updateItemDto as any;

      Object.assign(item, basicItemFields);
      await queryRunner.manager.save(Item, item);

      // Handle attribute regeneration (nuclear option)
      if (updateItemDto.itemAttributes && updateItemDto.itemAttributes.length > 0) {
        // 1) Remove existing variations and dependents
        const existingVariations = await queryRunner.manager.find(
          ItemVariation,
          { where: { itemId: id, adminId } },
        );
        const existingVariationIds = existingVariations.map((v) => v.id);
        if (existingVariationIds.length > 0) {
          await queryRunner.manager.delete(ItemVariationItemAttributeValue, {
            itemVariationId: In(existingVariationIds),
            adminId,
          });
          await queryRunner.manager.delete(ItemVariationProfit, {
            itemVariationId: In(existingVariationIds),
            adminId,
          });
          await queryRunner.manager.delete(ItemVariation, {
            itemId: id,
            adminId,
          });
        }

        // 2) Remove existing attribute values first, then attributes
        const existingAttributes = await queryRunner.manager.find(
          ItemAttribute,
          { where: { itemId: id, adminId } },
        );
        const existingAttributeIds = existingAttributes.map((a) => a.id);
        if (existingAttributeIds.length > 0) {
          await queryRunner.manager.delete(ItemAttributeValue, {
            itemAttributeId: In(existingAttributeIds),
            adminId,
          });
        }
        await queryRunner.manager.delete(ItemAttribute, {
          itemId: id,
          adminId,
        });

        // 3) Create new attributes and values
        const attributeValuesGroups: ItemAttributeValue[][] = [];
        const attributeValueMap = new Map<string, number>();

        for (const attributeDto of updateItemDto.itemAttributes) {
          const attribute = await queryRunner.manager.save(ItemAttribute, {
            name: attributeDto.name,
            itemId: id,
            adminId,
          });

          const currentAttributeValues: ItemAttributeValue[] = [];
          if (
            attributeDto.itemAttributeValues &&
            attributeDto.itemAttributeValues.length > 0
          ) {
            for (const valueDto of attributeDto.itemAttributeValues) {
              const attributeValue = await queryRunner.manager.save(
                ItemAttributeValue,
                {
                  ...valueDto,
                  itemAttributeId: attribute.id,
                  adminId,
                },
              );
              currentAttributeValues.push(attributeValue);
              attributeValueMap.set(
                `${attributeDto.name}:${valueDto.name}`,
                attributeValue.id,
              );
            }
          }

          if (currentAttributeValues.length > 0) {
            attributeValuesGroups.push(currentAttributeValues);
          }
        }

        // 4) Recreate variations
        if (updateItemDto.itemVariations && updateItemDto.itemVariations.length > 0) {
          for (const variationDto of updateItemDto.itemVariations) {
            const variation = await queryRunner.manager.save(ItemVariation, {
              ...variationDto,
              itemId: id,
              adminId,
              id: undefined, // Create new variation
            });

            if (variationDto.itemVariationImages) {
              for (const img of variationDto.itemVariationImages) {
                await queryRunner.manager.save(ItemVariationImage, { ...img, itemVariationId: variation.id, adminId });
              }
            }

            if (variationDto.itemVariationProfits) {
              for (const p of variationDto.itemVariationProfits) {
                await queryRunner.manager.save(ItemVariationProfit, { ...p, itemVariationId: variation.id, adminId });
              }
            }

            await queryRunner.manager.save(ItemVariationProfit, { itemVariationId: variation.id, adminId, profit_target_level: 0, is_enabled: true });
            await queryRunner.manager.save(ItemVariationProfit, { itemVariationId: variation.id, adminId, profit_target_level: 1, is_enabled: true });

            const linkIds: number[] = [];
            if (variationDto.attributeValues) {
              for (const av of variationDto.attributeValues) {
                const vid = attributeValueMap.get(`${av.attributeName}:${av.valueName}`);
                if (vid) linkIds.push(vid);
              }
            }

            // Also populate linkIds from explicit attributeValueIds if provided in reconstruction
            if (variationDto.attributeValueIds) {
              linkIds.push(...variationDto.attributeValueIds);
            }

            for (const vid of linkIds) {
              await queryRunner.manager.save(ItemVariationItemAttributeValue, { itemVariationId: variation.id, itemAttributeValueId: vid, adminId });
            }
          }
        } else if (attributeValuesGroups.length > 0) {
          // Fallback to Cartesian
          const combinations: ItemAttributeValue[][] =
            attributeValuesGroups.reduce(
              (acc: ItemAttributeValue[][], values: ItemAttributeValue[]) => {
                if (acc.length === 0) return values.map((v) => [v]);
                const next: ItemAttributeValue[][] = [];
                for (const combo of acc) {
                  for (const v of values) {
                    next.push([...combo, v]);
                  }
                }
                return next;
              },
              [],
            );

          for (const combo of combinations) {
            const variationName = combo.map((v) => v.name).join(' / ');
            const variation = await queryRunner.manager.save(ItemVariation, {
              itemId: id,
              adminId,
              name: variationName,
              price: 0,
              initial_price: 0,
              cost: 0,
              is_enabled: true,
            });

            for (const value of combo) {
              await queryRunner.manager.save(ItemVariationItemAttributeValue, {
                itemVariationId: variation.id,
                itemAttributeValueId: value.id,
                adminId,
              });
            }

            if (updateItemDto.profit_level_count) {
              for (
                let index = 0;
                index <= updateItemDto.profit_level_count;
                index++
              ) {
                await queryRunner.manager.save(ItemVariationProfit, {
                  itemVariationId: variation.id,
                  adminId,
                  profit_target_level: index,
                  profit_rate: null,
                  profit_fixed: null,
                  is_enabled: true,
                });
              }
            }
          }
        }
      } else {
        // Handle when attributes NOT recreated (simple update or adding vars to existing)
        if (updateItemDto.itemVariations && updateItemDto.itemVariations.length > 0) {
          for (const variationDto of updateItemDto.itemVariations) {
            const {
              itemVariationImages: _updateImages,
              itemVariationProfits: _updateProfits,
              attributeValueIds: _updateAttributeValueIds,
              deletedImageIds: _updateDeletedImageIds,
              ...variationFields
            } = variationDto as any;

            const variation = await queryRunner.manager.save(ItemVariation, {
              ...variationFields,
              itemId: id,
              adminId,
            });

            if (_updateImages && _updateImages.length > 0) {
              await queryRunner.manager.delete(ItemVariationImage, {
                itemVariationId: variation.id,
                adminId,
              });
              for (const imageDto of _updateImages) {
                await queryRunner.manager.save(ItemVariationImage, {
                  ...imageDto,
                  itemVariationId: variation.id,
                  adminId,
                });
              }
            }

            if (_updateProfits && _updateProfits.length > 0) {
              for (const profitDto of _updateProfits) {
                await queryRunner.manager.save(ItemVariationProfit, {
                  ...profitDto,
                  itemVariationId: variation.id,
                  adminId,
                });
              }
            }

            const deletedImageIds = _updateDeletedImageIds;
            if (deletedImageIds && deletedImageIds.length > 0) {
              await queryRunner.manager.delete(ItemVariationImage, {
                id: In(deletedImageIds),
                itemVariationId: variation.id,
                adminId,
              });
            }
          }

          // Clean up deleted variations if any logic demanded it (not explicit in DTO but good hygiene? No, stay strict to logic)
          // Check standard profit level count updates
          const listItemVariationsId = updateItemDto.itemVariations.map(v => v.id).filter(id => !!id);
          if (
            updateItemDto.profit_level_count !== null &&
            updateItemDto.profit_level_count !== existstingProfitLevelCount
          ) {
            await queryRunner.manager.delete(ItemVariationProfit, {
              itemVariationId: In(listItemVariationsId),
              adminId,
            });

            for (const itemVariationId of listItemVariationsId) {
              for (
                let index = 0;
                index <= updateItemDto.profit_level_count;
                index++
              ) {
                await queryRunner.manager.save(ItemVariationProfit, {
                  itemVariationId,
                  adminId,
                  profit_target_level: index,
                  profit_rate: null,
                  profit_fixed: null,
                  is_enabled: true,
                });
              }
            }
          } else if (updateItemDto.profit_level_count === null) {
            await queryRunner.manager.delete(ItemVariationProfit, {
              itemVariationId: In(listItemVariationsId),
              adminId,
            });
          }
        }
      }

      // check if is variation is changed
      if (updateItemDto.is_variation !== existstingIsVariation) {
        // If turning OFF variation
        if (updateItemDto.is_variation === false) {
          const itemAttributes = await queryRunner.manager.find(ItemAttribute, {
            where: { itemId: id, adminId },
          });
          const itemAttributeIds = itemAttributes.map((a) => a.id);

          // Cascading deletes
          // Note: we can't easily get ALL variation IDs unless we query them, 
          // essentially valid list was itemVariations passed in, OR we query DB.
          // Safer to query all variations for this item
          const allVariations = await queryRunner.manager.find(ItemVariation, { where: { itemId: id, adminId } });
          const allVariationIds = allVariations.map(v => v.id);

          if (allVariationIds.length > 0) {
            await queryRunner.manager.delete(ItemVariationItemAttributeValue, {
              itemVariationId: In(allVariationIds),
              adminId,
            });
            await queryRunner.manager.delete(ItemVariationProfit, {
              itemVariationId: In(allVariationIds),
              adminId,
            });
            await queryRunner.manager.delete(ItemVariation, {
              itemId: id,
              adminId,
            });
          }

          if (itemAttributeIds.length > 0) {
            await queryRunner.manager.delete(ItemAttributeValue, {
              itemAttributeId: In(itemAttributeIds),
              adminId,
            });
          }
          await queryRunner.manager.delete(ItemAttribute, {
            itemId: id,
            adminId,
          });

          // create new default variation and its profit
          const variationName = 'バリエーション';
          const variation = await queryRunner.manager.save(ItemVariation, {
            itemId: item.id,
            adminId,
            name: variationName,
            price: 0,
            initial_price: 0,
            cost: 0,
          });

          if (updateItemDto.profit_level_count) {
            for (
              let index = 0;
              index <= updateItemDto.profit_level_count;
              index++
            ) {
              await queryRunner.manager.save(ItemVariationProfit, {
                itemVariationId: variation.id,
                adminId,
                profit_target_level: index,
                profit_rate: null,
                profit_fixed: null,
                is_enabled: true,
              });
            }
          }
        }
      }

      // Handle categories update
      if (updateItemDto.itemCategories) {
        await queryRunner.manager.delete(ItemCategory, { itemId: id, adminId });

        for (const categoryDto of updateItemDto.itemCategories) {
          await queryRunner.manager.save(ItemCategory, {
            ...categoryDto,
            itemId: id,
            adminId,
          });
        }
      }

      // Handle labels update
      if (updateItemDto.itemItemLabels) {
        await queryRunner.manager.delete(ItemItemLabel, {
          itemId: id,
          adminId,
        });

        for (const labelDto of updateItemDto.itemItemLabels) {
          await queryRunner.manager.save(ItemItemLabel, {
            ...labelDto,
            itemId: id,
            adminId,
          });
        }
      }

      // Handle user voices update
      if (updateItemDto.itemUserVoices) {
        await queryRunner.manager.delete(ItemUserVoice, {
          itemId: id,
          adminId,
        });

        for (const userVoiceDto of updateItemDto.itemUserVoices) {
          await queryRunner.manager.save(ItemUserVoice, {
            ...userVoiceDto,
            itemId: id,
            adminId,
          });
        }
      }

      // Handle options update
      if (updateItemDto.itemOptions && updateItemDto.itemOptions.length > 0) {
        for (const optionDto of updateItemDto.itemOptions) {
          const { itemOptionValues: optionValuesDto } = optionDto;
          const option = await queryRunner.manager.update(
            ItemOption,
            optionDto.id,
            {
              name: optionDto.name,
              itemId: id,
              adminId,
            },
          );

          if (
            optionDto.deletedOptionValueIds &&
            optionDto.deletedOptionValueIds.length > 0
          ) {
            await queryRunner.manager.delete(ItemOptionValue, {
              id: In(optionDto.deletedOptionValueIds),
              itemOptionId: optionDto.id,
              adminId,
            });
          }

          if (optionValuesDto && optionValuesDto.length > 0) {
            for (const valueDto of optionValuesDto) {
              await queryRunner.manager.save(ItemOptionValue, {
                ...valueDto,
                itemOptionId: optionDto.id,
                adminId,
              });
            }
          }
        }
      }

      if (
        updateItemDto.deletedOptionIds &&
        updateItemDto.deletedOptionIds.length > 0
      ) {
        await queryRunner.manager.delete(ItemOptionValue, {
          itemOptionId: In(updateItemDto.deletedOptionIds),
          adminId,
        });
        await queryRunner.manager.delete(ItemOption, {
          id: In(updateItemDto.deletedOptionIds),
          itemId: id,
          adminId,
        });
      }

      // Handle statuses update
      if (
        updateItemDto.deletedStatusIds &&
        updateItemDto.deletedStatusIds.length > 0
      ) {
        await queryRunner.manager.delete(ItemStatus, {
          id: In(updateItemDto.deletedStatusIds),
          itemId: id,
          adminId,
        });
      }
      if (updateItemDto.itemStatuses && updateItemDto.itemStatuses.length > 0) {
        for (const statusDto of updateItemDto.itemStatuses) {
          await queryRunner.manager.save(ItemStatus, {
            ...statusDto,
            itemId: id,
            adminId,
          });
        }
      }

      await queryRunner.commitTransaction();
      return this.findOne(id, adminId);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async remove(id: number, adminId: number): Promise<void> {
    const item = await this.findOne(id, adminId);
    await this.itemRepository.softDelete(id);
  }

  async listProductPage(itemIds: number[]) {
    const lowestPriceVariationSubQuery = this.itemVariationRepository
      .createQueryBuilder('subVariation')
      .select('subVariation.id')
      // correlate to outer item
      .where('subVariation.item_id = item.id')
      .andWhere('subVariation.is_enabled = :isEnabled', { isEnabled: true })
      .andWhere('subVariation.deleted_at IS NULL')
      .orderBy('subVariation.price', 'ASC')
      .limit(1);

    const items = await this.itemRepository
      .createQueryBuilder('item')
      .leftJoinAndSelect(
        'item.itemVariations',
        'itemVariation',
        // use subquery selecting only id and wrap in parentheses for valid SQL
        `itemVariation.id = ( ${lowestPriceVariationSubQuery.getQuery()} ) AND itemVariation.deleted_at IS NULL`,
      )
      .leftJoinAndSelect(
        'itemVariation.itemVariationImages',
        'itemVariationImage',
        'itemVariationImage.deleted_at IS NULL',
      )
      .leftJoinAndSelect(
        'item.itemCategories',
        'itemCategory',
        'itemCategory.deleted_at IS NULL',
      )
      .leftJoinAndSelect(
        'itemCategory.category',
        'category',
        'category.deleted_at IS NULL',
      )
      .setParameters(lowestPriceVariationSubQuery.getParameters()) // Pass subquery parameters
      .where('item.id IN (:...itemIds)', { itemIds })
      .andWhere('item.is_enabled = :isEnabled', { isEnabled: true })
      .getMany();

    // Transform to category-grouped structure
    const plainItems = JSON.parse(JSON.stringify(items));
    const categoryIdToGroup: Map<
      number,
      { id: number; name: string; items: any[] }
    > = new Map();

    for (const item of plainItems) {
      const itemForCategory = { ...item };
      // Avoid nesting categories inside items in the grouped result
      delete itemForCategory.itemCategories;

      if (Array.isArray(item.itemCategories)) {
        for (const itemCategory of item.itemCategories) {
          const category = itemCategory?.category;
          if (!category) continue;
          const categoryId: number = category.id;
          const categoryName: string = category.name;

          if (!categoryIdToGroup.has(categoryId)) {
            categoryIdToGroup.set(categoryId, {
              id: categoryId,
              name: categoryName,
              items: [],
            });
          }
          categoryIdToGroup.get(categoryId).items.push(itemForCategory);
        }
      }
    }

    // Convert map to array
    return Array.from(categoryIdToGroup.values());
  }

  async findItemById(id: number): Promise<Item> {
    const item = await this.itemRepository.findOne({
      where: { id, is_enabled: true },
    });
    if (!item) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }
    return item;
  }

  async attachSubscription(data: AttachSubscriptionDto): Promise<void> {
    const {
      userId,
      itemId,
      orderId,
      orderPaymentId,
      lastPaymentAt,
      startDate,
      endDate,
      statusId,
    } = data;
    await this.itemUserSubscribedRepository.save({
      userId,
      itemId,
      orderId,
      orderPaymentId,
      lastPaymentAt: lastPaymentAt,
      startDate,
      endDate,
      statusId,
    });
  }

  async checkExistSubscription(
    userId: number,
    itemId: number,
  ): Promise<{ data: ItemUserSubscribed; isExist: boolean }> {
    const subscription = await this.itemUserSubscribedRepository.findOne({
      where: { userId, itemId, statusId: ItemSubscriptionStatusEnum.ACTIVE },
    });
    return {
      data: subscription,
      isExist: subscription ? true : false,
    };
  }

  async updateSubscription(data: AttachSubscriptionDto): Promise<void> {
    await this.itemUserSubscribedRepository.update(data.id, data);
  }

  async findExpiredSubscriptions(): Promise<ItemUserSubscribed[]> {
    // Get subscriptions where today is exactly one day after the endDate (ignore time, only compare date part)
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    // Remove time portion, leave just the date
    const startOfYesterday = new Date(yesterday.setUTCHours(0, 0, 0, 0));
    const endOfYesterday = new Date(yesterday.setUTCHours(23, 59, 59, 999));

    const subscriptions = await this.itemUserSubscribedRepository.find({
      where: {
        endDate: Between(startOfYesterday, endOfYesterday),
        statusId: ItemSubscriptionStatusEnum.ACTIVE,
      },
    });
    return subscriptions;
  }

  async setExpiredSubscription(
    subscription: ItemUserSubscribed,
  ): Promise<void> {
    await this.itemUserSubscribedRepository.update(subscription.id, {
      statusId: ItemSubscriptionStatusEnum.INACTIVE,
    });
  }

  async getListItemVariation(itemId: number) {
    const itemVariations = await this.itemVariationRepository.find({
      where: {
        itemId,
      },
      relations: ['itemVariationImages'],
    });
    return itemVariations;
  }

  async getListItemStatus(itemId: number) {
    const itemStatuses = await this.itemStatusRepository.find({
      where: {
        itemId,
      },
    });
    return itemStatuses;
  }

  async getListItemOptionValue(itemOptionValueId: number) {
    const itemOptionValue = await this.itemOptionValueRepository.findOne({
      where: {
        id: itemOptionValueId,
      },
    });
    const itemOptionId = itemOptionValue.itemOptionId;
    if (!itemOptionId) {
      throw new NotFoundException(
        `Item Option Value with ID ${itemOptionValueId} not found`,
      );
    }

    const itemOptionValues = await this.itemOptionValueRepository.find({
      where: {
        itemOptionId: itemOptionId,
      },
    });
    if (!itemOptionValues) {
      throw new NotFoundException(
        `Item Option with ID ${itemOptionId} not found`,
      );
    }
    return itemOptionValues;
  }

  async calculateProfit(itemVariationProfitId: number) {
    const itemVariationProfit =
      await this.itemVariationProfitRepository.findOne({
        where: {
          id: itemVariationProfitId,
        },
        relations: ['itemVariation'],
      });

    const price = itemVariationProfit.itemVariation.price;
    let profitPrice = 0;

    if (itemVariationProfit.profit_fixed) {
      profitPrice = itemVariationProfit.profit_fixed;
      console.log('profitPrice fixed', profitPrice);
    } else {
      const profitRate = itemVariationProfit.profit_rate ?? 0;
      profitPrice = (price * profitRate) / 100;
      console.log('profitPrice', profitPrice);
    }

    return profitPrice;
  }

  async cancelSubscription(orderId: number): Promise<ItemUserSubscribed> {
    const subscription = await this.itemUserSubscribedRepository.findOne({
      where: { orderId },
    });
    if (!subscription) {
      throw new NotFoundException(
        `Subscription with order ID ${orderId} not found`,
      );
    }
    await this.itemUserSubscribedRepository.update(subscription.id, {
      statusId: ItemSubscriptionStatusEnum.INACTIVE,
    });
    return subscription;
  }

  async getItemPageDetail(id: number) {
    const item = await this.itemRepository
      .createQueryBuilder('item')
      .leftJoinAndSelect('item.itemAttributes', 'itemAttribute')
      .leftJoinAndSelect(
        'itemAttribute.itemAttributeValues',
        'itemAttributeValue',
      )
      .leftJoinAndSelect('item.itemOptions', 'itemOption')
      .leftJoinAndSelect('itemOption.itemOptionValues', 'itemOptionValue')
      .leftJoinAndSelect('item.itemVariations', 'itemVariation')
      .where('item.id = :id', { id })
      .andWhere('item.is_enabled = :isEnabled', { isEnabled: true })
      .getOne();

    if (!item) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }

    return item;
  }

  async getPriceInfo(itemAttributesValuesIds: number[], itemId: number) {
    const itemVariationAttributeValues: ItemVariationItemAttributeValue | null =
      null;

    console.log('itemId', itemId);
    if (itemAttributesValuesIds && itemAttributesValuesIds.length > 0) {
      const itemVariation = await this.itemVariationRepository
        .createQueryBuilder('iv')
        // filter only variations that have ANY of the requested attribute values
        .innerJoin('iv.itemVariationItemAttributeValues', 'ivv')
        .andWhere('ivv.itemAttributeValueId IN (:...ids)', {
          ids: itemAttributesValuesIds,
        })

        // eager-load the same relations as Eloquent `with(...)`
        .leftJoinAndSelect('iv.itemVariationImages', 'ivi')
        .leftJoinAndSelect('ivi.file', 'iviFile')
        .leftJoinAndSelect('iv.item', 'item')

        // make sure we’ve matched ALL requested attribute values
        .groupBy('iv.id')
        .addGroupBy('ivi.id')
        .addGroupBy('iviFile.id')
        .addGroupBy('item.id')
        .having('COUNT(DISTINCT ivv.itemAttributeValueId) = :count', {
          count: itemAttributesValuesIds.length,
        })
        .getOne();

      return itemVariation;
    } else if (itemId) {
      const itemVariation = await this.itemVariationRepository.findOne({
        where: {
          itemId: itemId,
        },
        relations: ['itemVariationImages'],
      });

      return itemVariation;
    } else {
      throw new BadRequestException('Invalid request');
    }
  }
}
