import {
  IsString,
  IsEmail,
  IsOptional,
  IsNotEmpty,
  MaxLength,
  MinLength,
  IsInt,
  Min,
  IsBoolean,
  IsEnum,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { MemberTypeStatus } from '../enums/member.enum';

export class CreateMemberDto {
  @IsEnum(MemberTypeStatus)
  @IsNotEmpty()
  @Transform(({ value }) => parseInt(value))
  statusTypeId: MemberTypeStatus;

  @IsEmail()
  @IsOptional()
  @MaxLength(255)
  email?: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(255)
  password: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  avatarImageFileId?: number;

  @IsBoolean()
  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value === 'true';
    }
    return value;
  })
  isMailNotifyEnabled?: boolean;

  @IsString()
  @IsOptional()
  @MaxLength(1000)
  memo?: string;
}
