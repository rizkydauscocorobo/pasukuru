import {
  IsString,
  IsInt,
  IsBoolean,
  IsOptional,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateSimpleItemDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsInt()
  @Min(0)
  sort_no: number;

  @IsInt()
  cart_button_type_id: number;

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
}
