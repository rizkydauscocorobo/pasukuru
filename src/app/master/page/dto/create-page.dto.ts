import { IsOptional } from 'class-validator';

export class CreatePageDto {
  @IsOptional()
  adminId: number;
}
