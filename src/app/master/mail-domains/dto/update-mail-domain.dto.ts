import { PartialType } from '@nestjs/mapped-types';
import { CreateMailDomainDto } from './create-mail-domain.dto';

export class UpdateMailDomainDto extends PartialType(CreateMailDomainDto) {}
