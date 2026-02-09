import {
  IsString,
  IsEmail,
  IsOptional,
  IsBoolean,
  MinLength,
  MaxLength,
  IsNumber,
} from 'class-validator';

export class CreateAdminDto {
  @IsOptional()
  @IsEmail()
  email: string;

  @IsOptional()
  password: string;

  @IsString()
  @MaxLength(255)
  businessName: string;

  @IsString()
  @MaxLength(500)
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
  @IsBoolean()
  @MaxLength(255)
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

export class SelfRegisterAdminDto {
  @IsString()
  representativeName: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  @MaxLength(255)
  subDomain: string;
}
