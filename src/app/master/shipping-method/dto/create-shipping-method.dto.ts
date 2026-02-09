import {
  IsString,
  IsBoolean,
  IsOptional,
  IsArray,
  ValidateNested,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateShippingMethodVariationDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsOptional()
  price?: number;
}

export class CreateShippingMethodDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateShippingMethodVariationDto)
  variations?: CreateShippingMethodVariationDto[];
}
