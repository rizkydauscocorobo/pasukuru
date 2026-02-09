import { IsString, IsOptional, MaxLength, IsHexColor } from 'class-validator';

export class CreateItemLabelDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsString()
  @MaxLength(255)
  color: string;

  @IsOptional()
  @IsString()
  @IsHexColor()
  @MaxLength(7)
  background_color?: string;
}
