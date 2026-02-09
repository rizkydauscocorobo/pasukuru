import { IsDate, IsEnum, IsInt, IsNotEmpty, IsOptional } from 'class-validator';
import { ItemSubscriptionStatusEnum } from '../enums/item-subscription-status-enum';

export class AttachSubscriptionDto {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsNotEmpty()
  @IsInt()
  userId: number;

  @IsNotEmpty()
  @IsInt()
  itemId: number;

  @IsNotEmpty()
  @IsInt()
  orderId: number;

  @IsNotEmpty()
  @IsInt()
  orderPaymentId: number;

  @IsNotEmpty()
  @IsDate()
  lastPaymentAt: Date;

  @IsNotEmpty()
  @IsDate()
  startDate: Date;

  @IsNotEmpty()
  @IsDate()
  endDate: Date;

  @IsNotEmpty()
  @IsEnum(ItemSubscriptionStatusEnum)
  statusId: ItemSubscriptionStatusEnum;
}
