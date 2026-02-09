import { PartialType } from '@nestjs/mapped-types';
import { CreateUserMailDto } from './create-user-mail.dto';
import { IsNumber, IsOptional } from 'class-validator';

export class UpdateUserMailDto extends PartialType(CreateUserMailDto) {
  @IsOptional()
  @IsNumber()
  id?: number;
}
