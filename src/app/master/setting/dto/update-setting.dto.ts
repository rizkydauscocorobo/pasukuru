import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { PrefTypeEnum } from '../../prefecture-type/enums/prefecture-type-enum';
import { IsBoolean } from 'class-validator';
import { IsNumber } from 'class-validator';

export class UpdateSettingDto {
  @IsString()
  @IsEmail()
  email: string;

  @IsOptional()
  password?: string;

  @IsString()
  @MaxLength(255)
  businessName: string;

  @IsOptional()
  @IsString()
  businessAddress: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  stripeSecretKey?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  contactEmail?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  contactPhoneNumber?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  representativeName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  productDeliveryTime?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  paymentMethodAndTiming?: string;

  @IsOptional()
  aboutReturnsExchangesCancellations?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  returnDate?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  returnShipping?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  productInformationEtc?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  secondhandDealer?: string;

  @IsOptional()
  @IsNumber()
  avatarImageFileId?: number;

  @IsOptional()
  @IsNumber()
  shopLogoFileId?: number;

  @IsOptional()
  @IsBoolean()
  isEnabled?: boolean;

  @IsOptional()
  @IsNumber()
  maxPage?: number;

  @IsOptional()
  isSetupCompleted?: boolean;

  @IsOptional()
  sellingType?: 'NEW GOODS' | 'USED GOODS';
}

export class UpdateUserSettingDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  nameKana?: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsOptional()
  password?: string;

  @IsOptional()
  dateOfBirth?: string;

  @IsOptional()
  tel?: string;

  @IsOptional()
  postCode?: string;

  @IsOptional()
  prefectureId?: PrefTypeEnum;

  @IsOptional()
  address?: string;
}
