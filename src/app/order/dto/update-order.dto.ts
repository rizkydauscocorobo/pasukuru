import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateOrderDto } from './create-order.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class UpdateOrderSaleDto {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsString()
  name: string;

  @IsInt()
  price: number;

  @IsInt()
  quantity: number;

  @IsOptional()
  @IsInt()
  itemId?: number;

  @IsOptional()
  @IsInt()
  itemVariationId?: number;

  @IsOptional()
  @IsInt()
  itemOptionValueId?: number;

  @IsOptional()
  @IsInt()
  saleTypeId?: number;
}

export class UpdateOrderCostDto {
  @IsOptional()
  @IsInt()
  id?: number;
  @IsString()
  name: string;

  @IsInt()
  cost: number;

  @IsInt()
  quantity: number;
}

export class UpdateOrderProfitDto {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsInt()
  agentId: number;

  @IsInt()
  profitTargetLevel: number;

  @IsInt()
  profit: number;

  @IsInt()
  quantity: number;

  @IsOptional()
  @IsInt()
  itemVariationId?: number;
}

export class UpdateOrderItemVariationItemOptionValueDto {
  @IsOptional()
  @IsInt()
  id: number;

  @IsInt()
  itemOptionValueId: number;
}

export class UpdateOrderItemVariationDto {
  @IsOptional()
  @IsInt()
  id: number;

  @IsInt()
  itemVariationId: number;

  @IsInt()
  quantity: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateOrderItemVariationItemOptionValueDto)
  orderItemVariationItemOptionValues?: UpdateOrderItemVariationItemOptionValueDto[];
}

export class UpdateOrderItemDto {
  @IsOptional()
  @IsInt()
  id: number;

  @IsInt()
  @IsOptional()
  orderId: number;

  @IsInt()
  itemId: number;

  @IsInt()
  shippingMethodVariationId: number;

  @IsInt()
  itemStatusId: number;

  @IsBoolean()
  isSubscription: boolean;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateOrderItemVariationDto)
  orderItemVariations?: UpdateOrderItemVariationDto[];
}

export class UpdateOrderDto extends PartialType(
  OmitType(CreateOrderDto, ['orderItems']),
) {
  @ApiPropertyOptional({ type: [UpdateOrderSaleDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateOrderSaleDto)
  orderSales?: UpdateOrderSaleDto[];

  @ApiPropertyOptional({ type: [UpdateOrderCostDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateOrderCostDto)
  orderCosts?: UpdateOrderCostDto[];

  @ApiPropertyOptional({ type: [UpdateOrderProfitDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateOrderProfitDto)
  orderProfits?: UpdateOrderProfitDto[];

  @ApiPropertyOptional({ type: [UpdateOrderItemDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateOrderItemDto)
  orderItems?: UpdateOrderItemDto[];
}
