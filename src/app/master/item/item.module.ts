import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemService } from './item.service';
import { ItemController } from './item.controller';
import { Item } from './entities/item.entity';
import { ItemVariation } from './entities/item-variation.entity';
import { ItemVariationProfit } from './entities/item-variation-profit.entity';
import { ItemVariationImage } from './entities/item-variation-image.entity';
import { ItemVariationItemAttributeValue } from './entities/item-variation-item-attribute-value.entity';
import { ItemAttribute } from './entities/item-attribute.entity';
import { ItemAttributeValue } from './entities/item-attribute-value.entity';
import { ItemItemLabel } from './entities/item-item-label.entity';
import { ItemCategory } from './entities/item-category.entity';
import { ItemStatus } from './entities/item-status.entity';
import { ItemOptionValue } from './entities/item-option-value.entity';
import { ItemOption } from './entities/item-option.entity';
import { ItemUserVoice } from './entities/item-user-voice.entity';
import { ItemLabelModule } from '../item-label/item-label.module';
import { CategoryModule } from '../category/category.module';
import { FileModule } from '../file/file.module';
import { AgentModule } from '../agent/agent.module';
import { ItemUserSubscribed } from './entities/item-user-subscribed.entity';
import { Attribute } from '../attribute/entities/attribute.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Item,
      ItemVariation,
      ItemVariationImage,
      ItemVariationProfit,
      ItemVariationItemAttributeValue,
      ItemAttribute,
      ItemAttributeValue,
      ItemItemLabel,
      ItemCategory,
      ItemStatus,
      ItemOptionValue,
      ItemOption,
      ItemUserVoice,
      ItemUserSubscribed,
      Attribute,
    ]),
    ItemLabelModule,
    CategoryModule,
    FileModule,
    AgentModule,
  ],
  controllers: [ItemController],
  providers: [ItemService],
  exports: [ItemService],
})
export class ItemModule { }
