import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
  IsArray,
} from 'class-validator';
import { ComponentName } from '../enums/component-name.enum';
import { Type } from 'class-transformer';

export class UpdatePageComponentDto {
  @IsNotEmpty()
  @IsEnum(ComponentName)
  componentName: ComponentName;

  @IsNotEmpty()
  @IsString()
  componentType: string;

  @IsOptional()
  componentDefinition: any;

  @IsOptional()
  @IsString()
  htmlDefinition: string;
}

export class UpdatePageDto {
  @IsNotEmpty()
  @IsNumber()
  id: number;

  @IsNotEmpty()
  pageName: string;

  @IsOptional()
  slug?: string;

  @IsOptional()
  @IsString()
  stripeSecretKey?: string;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdatePageComponentDto)
  pageComponents?: UpdatePageComponentDto[];
}
