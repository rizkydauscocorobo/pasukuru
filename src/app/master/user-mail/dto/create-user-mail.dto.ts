import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateUserMailDto {
  @IsOptional()
  @IsArray()
  tempUserIdAll: number[];

  @IsString()
  @MaxLength(255)
  title: string;

  @IsString()
  body: string;

  @IsOptional()
  sentAt: Date;
}
