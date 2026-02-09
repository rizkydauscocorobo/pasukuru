import { PartialType, OmitType } from '@nestjs/mapped-types';
import {
  CreateShippingMethodDto,
  CreateShippingMethodVariationDto,
} from './create-shipping-method.dto';
import { IsOptional, IsArray, ValidateNested, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateShippingMethodVariationDto extends PartialType(
  CreateShippingMethodVariationDto,
) {
  @IsOptional()
  @IsNumber()
  id?: number;
}

export class UpdateShippingMethodDto extends PartialType(
  OmitType(CreateShippingMethodDto, ['variations']),
) {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateShippingMethodVariationDto)
  variations?: UpdateShippingMethodVariationDto[];

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  deletedVariationIds?: number[];
}
