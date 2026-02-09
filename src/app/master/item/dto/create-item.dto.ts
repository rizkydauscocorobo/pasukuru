import {
  IsString,
  IsInt,
  IsBoolean,
  IsOptional,
  IsArray,
  ValidateNested,
  MaxLength,
  Min,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CartButtonTypeEnum } from '../enums/cart-button-type-enum';
import { MembershipPeriodEnum } from '../enums/membership-period-enum';
import { MembershipCycleEnum } from '../enums/membership-cycle-enum';

export class CreateItemVariationImageDto {
  @IsInt()
  fileId: number;

  @IsOptional()
  @IsInt()
  sortNo?: number;
}

export class CreateItemVariationProfitDto {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsInt()
  profit_target_level: number;

  @IsOptional()
  @IsInt()
  profit_rate?: number;

  @IsOptional()
  @IsInt()
  profit_fixed?: number;
}

export class CreateItemVariationDto {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  stripe_price_id?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  sku?: string;

  @IsOptional()
  @IsArray()
  attributeValues?: { attributeName: string; valueName: string }[];

  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @IsOptional()
  @IsInt()
  price?: number;

  @IsOptional()
  @IsInt()
  initial_price?: number;

  @IsOptional()
  @IsInt()
  cost?: number;

  @IsOptional()
  @IsString()
  short_summary?: string;

  @IsOptional()
  @IsInt()
  member_period_type_id?: number;

  @IsOptional()
  @IsInt()
  total_profit?: number;

  @IsOptional()
  @IsInt()
  purchase_price?: number;

  @IsOptional()
  @IsInt()
  purchase_agent_id?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemVariationImageDto)
  itemVariationImages?: CreateItemVariationImageDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemVariationProfitDto)
  itemVariationProfits?: CreateItemVariationProfitDto[];

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  attributeValueIds?: number[];
}

export class CreateItemAttributeValueDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsBoolean()
  isDisplay?: boolean;
}

export class CreateItemAttributeDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsOptional()
  @IsInt()
  attributeId?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemAttributeValueDto)
  itemAttributeValues?: CreateItemAttributeValueDto[];
}

export class CreateItemCategoryDto {
  @IsInt()
  categoryId: number;
}

export class CreateItemItemLabelDto {
  @IsInt()
  itemLabelId: number;
}

export class CreateItemUserVoiceDto {
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  message?: string;
}

export class CreateItemOptionDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsBoolean()
  isRequired: boolean;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemOptionValueDto)
  itemOptionValues?: CreateItemOptionValueDto[];
}

export class CreateItemOptionValueDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsInt()
  price: number;
}

export class CreateItemStatusDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsBoolean()
  isComplete: boolean;

  @IsOptional()
  @IsInt()
  memberId?: number;
}

export class CreateItemDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  service_id?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  stripe_product_id?: string;

  @IsOptional()
  @IsString()
  description_original?: string;

  @IsInt()
  @Min(0)
  sort_no: number;

  @IsInt()
  @IsOptional()
  cart_button_type_id?: number;

  @IsBoolean()
  is_quantity_displayed: boolean;

  @IsBoolean()
  is_stock_management: boolean;

  @IsBoolean()
  is_stopped: boolean;

  @IsBoolean()
  is_hidden: boolean;

  @IsBoolean()
  is_variation: boolean;

  @IsBoolean()
  is_subscription: boolean;

  @IsBoolean()
  is_available_installment: boolean;

  @IsOptional()
  @IsInt()
  membership_cycle_id?: number;

  @IsOptional()
  @IsString()
  delivery?: string;

  @IsOptional()
  @IsString()
  remarks?: string;

  @IsOptional()
  @IsString()
  product_delivery_time?: string;

  @IsOptional()
  @IsString()
  payment_method_and_timing?: string;

  @IsOptional()
  @IsString()
  about_returns_exchanges_cancellations?: string;

  @IsOptional()
  @IsString()
  return_date?: string;

  @IsOptional()
  @IsString()
  return_shipping?: string;

  @IsOptional()
  @IsString()
  product_information_etc?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  company?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  division?: string;

  @IsOptional()
  @IsString()
  tel?: string;

  @IsOptional()
  @IsString()
  manager_name?: string;

  @IsOptional()
  @IsInt()
  member_period_type_id?: number;

  @IsOptional()
  @IsInt()
  profit_level_count?: number;

  @IsOptional()
  @IsInt()
  shipping_method_id?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  contact_email?: string;

  @IsOptional()
  @IsString()
  summary?: string;

  @IsOptional()
  @IsString()
  short_summary?: string;

  // Nested entities
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemVariationDto)
  itemVariations?: CreateItemVariationDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemAttributeDto)
  itemAttributes?: CreateItemAttributeDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemCategoryDto)
  itemCategories?: CreateItemCategoryDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemItemLabelDto)
  itemItemLabels?: CreateItemItemLabelDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemUserVoiceDto)
  itemUserVoices?: CreateItemUserVoiceDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemOptionDto)
  itemOptions?: CreateItemOptionDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemStatusDto)
  itemStatuses?: CreateItemStatusDto[];
}
