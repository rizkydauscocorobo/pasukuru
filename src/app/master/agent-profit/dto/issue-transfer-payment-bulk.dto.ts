import {
  IsArray,
  ArrayNotEmpty,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';

export class IssueTransferPaymentBulkDto {
  @IsNotEmpty()
  transferDate: Date;

  @IsNotEmpty()
  targetMonth: Date;

  @IsArray()
  @ArrayNotEmpty()
  agentIds: number[];

  @IsOptional()
  adminId?: number;
}
