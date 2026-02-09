import { IsString, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateDomainDto {
  @IsNumber()
  @IsNotEmpty()
  adminId: number;

  @IsString()
  @IsNotEmpty()
  domain: string;

  @IsOptional()
  parentDomainId?: number;

  @IsOptional()
  @IsString()
  email?: string;
}

export class UpdateDomainDto {
  @IsNumber()
  @IsOptional()
  adminId?: number;

  @IsString()
  @IsOptional()
  domain?: string;
}
