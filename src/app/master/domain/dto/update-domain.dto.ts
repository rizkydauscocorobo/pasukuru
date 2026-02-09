import { IsString, IsNumber, IsOptional } from 'class-validator';

export class UpdateDomainDto {
  @IsNumber()
  @IsOptional()
  adminId?: number;

  @IsString()
  @IsOptional()
  email?: string;

  @IsOptional()
  isHostZoneApplicable?: boolean;
}
