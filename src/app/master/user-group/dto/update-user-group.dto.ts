import { OmitType, PartialType } from '@nestjs/mapped-types';
import {
  CreateUserGroupDto,
  CreateUserGroupGroupsDTO,
} from './create-user-group.dto';
import { IsArray, IsInt, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateUserGroupGroupsDTO extends PartialType(
  CreateUserGroupGroupsDTO,
) {
  @IsOptional()
  @IsInt()
  id?: number;
}

export class UpdateUserGroupDto extends PartialType(
  OmitType(CreateUserGroupDto, ['users']),
) {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  deletedUserIds?: number[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateUserGroupGroupsDTO)
  users?: UpdateUserGroupGroupsDTO[];
}
