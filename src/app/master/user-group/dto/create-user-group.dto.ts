import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserGroupGroupsDTO {
  @IsInt()
  userId: number;
}

export class CreateUserGroupDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsString()
  @IsOptional()
  about?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateUserGroupGroupsDTO)
  users: CreateUserGroupGroupsDTO[];
}
