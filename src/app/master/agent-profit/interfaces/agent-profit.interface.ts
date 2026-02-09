export interface AgentProfitPayload {
  id?: number;
  adminId: number;
  agentId: number;
  orderProfit: number;
  targetMonth: Date;
  transferDate: Date;
  fileId: number;
  remark?: string;
}
