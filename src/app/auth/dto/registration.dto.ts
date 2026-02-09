import {
  IsDate,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class PreRegistrationDto {
  @IsEmail({}, { message: 'Email is not valid' })
  email: string;

  @IsOptional()
  @IsString()
  domain?: string;
}

export class RegistrationProcess {
  @IsString({ message: 'Name is required' })
  name: string;

  @IsString({ message: 'Name kana is required' })
  nameKana: string;

  @IsString({ message: 'Password is required' })
  password: string;

  @IsNotEmpty({ message: 'Birthday is required' })
  dateOfBirth: Date;

  @IsString({ message: 'Phone number is required' })
  phoneNumber: string;

  @IsString({ message: 'Postal code is required' })
  postalCode: string;

  @IsNumber({}, { message: 'Prefecture is required' })
  prefectureId: number;

  @IsString({ message: 'Address is required' })
  address: string;

  @IsOptional()
  @IsString()
  domain?: string;

  @IsOptional()
  @IsNumber()
  adminId?: number;

  @IsNotEmpty({ message: 'Token is required' })
  token: string;
}
