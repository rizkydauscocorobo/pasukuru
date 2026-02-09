import { IsString, MaxLength, IsBoolean, IsOptional } from 'class-validator';

export class CreateAttributeDto {
    @IsString()
    @MaxLength(255)
    name: string;

    @IsOptional()
    @IsBoolean()
    is_enabled: boolean;
}
