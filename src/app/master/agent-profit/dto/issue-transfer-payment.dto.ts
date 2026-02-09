import { IsDate, IsNotEmpty, IsOptional } from 'class-validator';

export class IssueTransferPaymentDto {
  @IsNotEmpty()
  transferDate: Date;

  @IsNotEmpty()
  targetMonth: Date;

  @IsNotEmpty()
  agentId: number;

  @IsOptional()
  adminId?: number;

  @IsOptional()
  remark?: string;
}
