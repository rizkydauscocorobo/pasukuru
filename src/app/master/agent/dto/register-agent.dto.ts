import { PartialType } from '@nestjs/mapped-types';
import { CreateAgentDto } from './create-agent.dto';
import { IsOptional } from 'class-validator';

export class RegisterAgentDto extends PartialType(CreateAgentDto) {
  @IsOptional()
  adminId?: number;
}
