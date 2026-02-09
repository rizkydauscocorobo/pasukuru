import { IsInt, IsString, MaxLength } from 'class-validator';

export class CreateMailDomainDto {
  @IsString()
  @MaxLength(255)
  localPart: string;

  @IsString()
  @MaxLength(255)
  password: string;

  @IsInt()
  domainId: number;
}
