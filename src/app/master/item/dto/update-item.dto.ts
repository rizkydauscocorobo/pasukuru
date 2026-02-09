import { OmitType, PartialType } from '@nestjs/mapped-types';
import {
  CreateItemDto,
  CreateItemOptionDto,
  CreateItemOptionValueDto,
  CreateItemStatusDto,
  CreateItemVariationDto,
  CreateItemVariationImageDto,
  CreateItemVariationProfitDto,
} from './create-item.dto';
import { IsArray, IsInt, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateItemVariationProfitDto extends PartialType(
  CreateItemVariationProfitDto,
) {
  @IsOptional()
  @IsInt()
  itemVariationId?: number;
}

export class UpdateItemVariationImageDto extends PartialType(
  CreateItemVariationImageDto,
) {
  @IsOptional()
  @IsInt()
  id?: number;
}

export class UpdateItemOptionValueDto extends PartialType(
  CreateItemOptionValueDto,
) {
  @IsOptional()
  @IsInt()
  id?: number;
}

export class UpdateItemOptionDto extends PartialType(
  OmitType(CreateItemOptionDto, ['itemOptionValues']),
) {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsOptional()
  @IsArray()
  itemOptionValues?: UpdateItemOptionValueDto[];

  @IsOptional()
  @IsArray()
  deletedOptionValueIds?: number[];
}

export class UpdateItemStatusDto extends PartialType(CreateItemStatusDto) {
  @IsOptional()
  @IsInt()
  id?: number;
}

export class UpdateItemVariationDto extends PartialType(
  OmitType(CreateItemVariationDto, [
    'itemVariationImages',
    'itemVariationProfits',
  ]),
) {
  @IsOptional()
  id?: number;

  @IsOptional()
  @IsArray()
  deletedImageIds?: number[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateItemVariationImageDto)
  itemVariationImages?: UpdateItemVariationImageDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateItemVariationProfitDto)
  itemVariationProfits?: UpdateItemVariationProfitDto[];
}

export class UpdateItemDto extends PartialType(
  OmitType(CreateItemDto, ['itemVariations', 'itemStatuses', 'itemOptions']),
) {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateItemVariationDto)
  itemVariations?: UpdateItemVariationDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateItemStatusDto)
  itemStatuses?: UpdateItemStatusDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateItemOptionDto)
  itemOptions?: UpdateItemOptionDto[];

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  deletedStatusIds?: number[];

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  deletedOptionIds?: number[];
}
