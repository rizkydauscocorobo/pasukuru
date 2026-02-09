import { IsEnum, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { PaymentMethodTypeEnum } from '../enums/payment-method-enum';

export class CreatePaymentMethodDto {
  @IsOptional()
  adminId: number;

  @IsNotEmpty()
  @IsEnum(PaymentMethodTypeEnum)
  paymentMethodTypeId: PaymentMethodTypeEnum;
}
