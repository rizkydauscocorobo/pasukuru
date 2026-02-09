import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsEmail,
  IsOptional,
  IsBoolean,
  Min,
  Max,
  Length,
  Matches,
  IsArray,
  ValidateNested,
  IsEnum,
} from 'class-validator';
import { PrefTypeEnum } from 'src/app/master/prefecture-type/enums/prefecture-type-enum';
import { PaymentMethodTypeEnum } from 'src/app/master/payment-method/enums/payment-method-enum';
import { Type } from 'class-transformer';
import { OrderStatusEnum } from '../enum/order-status.enum';
import { InstallmentCycleEnum } from '../enum/installment-type.enum';

export interface CreateUserOrderDto {
  adminId: number;
  company_name?: string;
  name: string;
  name_kana?: string;
  email: string;
  tel?: string;
  pref_type_id?: PrefTypeEnum;
  address?: string;
  post_code?: string;
  date_of_birth?: Date;
}

export class OrderItemOptionValueDto {
  @IsNotEmpty()
  itemOptionValueId: number;
}

export class OrderItemDto {
  @IsNotEmpty()
  itemId: number;

  @IsNotEmpty()
  itemVariationId: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemOptionValueDto)
  itemOptionValues: OrderItemOptionValueDto[];

  @IsOptional()
  itemStatusId?: number;

  @IsNotEmpty()
  quantity: number;

  @IsNotEmpty()
  price: number;

  @IsOptional()
  shippingMethodVariationId?: number;
}

export class CreateOrderDto {
  @IsOptional()
  userId?: number;

  @IsOptional()
  adminId?: number;

  @IsOptional()
  pageId?: number;

  @IsOptional()
  pageSlug?: string;

  @IsOptional()
  agentUID?: string;

  @IsOptional()
  agentId?: number;

  @IsOptional()
  memberId?: number;

  @IsOptional()
  orderUserCompanyName?: string;

  @IsNotEmpty()
  orderUserName: string;

  @IsNotEmpty()
  orderUserNameKana: string;

  @IsNotEmpty()
  orderUserEmail: string;

  @IsOptional()
  orderPostCode: string;

  @IsOptional()
  orderUserTel: string;

  @IsNotEmpty()
  orderUserPrefTypeId: PrefTypeEnum;

  @IsOptional()
  orderUserAddress: string;

  @IsOptional()
  orderUserDateOfBirth: Date;

  @IsOptional()
  hopeContactDate: string;

  @IsOptional()
  content: string;

  @IsOptional()
  introducerName: string;

  @IsNotEmpty()
  paymentMethodTypeId: PaymentMethodTypeEnum;

  @IsNotEmpty()
  @IsBoolean()
  isInstallment: boolean;

  @IsOptional()
  installmentCycleId?: InstallmentCycleEnum;

  @IsNotEmpty()
  totalPrice: number;

  @IsNotEmpty()
  totalQuantity: number;

  @IsOptional()
  statusTypeId: OrderStatusEnum;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  orderItems: OrderItemDto[];
}
