import {
  IsString,
  IsEmail,
  IsOptional,
  IsInt,
  IsBoolean,
  MaxLength,
} from 'class-validator';

export class CreateAgentDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  tel?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsInt()
  memberId?: number;

  @IsOptional()
  @IsInt()
  parentAgentId?: number;

  @IsOptional()
  @IsInt()
  depthNumber?: number;

  @IsOptional()
  @IsInt()
  avatarImageFileId?: number;

  @IsOptional()
  @IsString()
  managerName?: string;

  @IsOptional()
  @IsString()
  bankName?: string;

  @IsOptional()
  @IsString()
  bankBranchName?: string;

  @IsOptional()
  @IsString()
  bankType?: string;

  @IsOptional()
  @IsString()
  bankNumber?: string;

  @IsOptional()
  @IsString()
  bankUserName?: string;

  @IsOptional()
  // @IsBoolean()
  bonusSettingEnabled?: number;

  @IsOptional()
  @IsInt()
  statusTypeId?: number;

  @IsOptional()
  @IsString()
  qtag?: string;

  @IsOptional()
  @IsString()
  memo?: string;
}
