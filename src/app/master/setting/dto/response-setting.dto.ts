import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { PrefTypeEnum } from '../../prefecture-type/enums/prefecture-type-enum';

export class ResponseSettingUserDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  nameKana?: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsOptional()
  dateOfBirth?: Date;

  @IsOptional()
  tel?: string;

  @IsOptional()
  postCode?: string;

  @IsOptional()
  prefectureId?: PrefTypeEnum;

  @IsOptional()
  address?: string;
}
