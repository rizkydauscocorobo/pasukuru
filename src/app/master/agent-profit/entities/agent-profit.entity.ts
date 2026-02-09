import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  JoinColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Agent } from '../../agent/entities/agent.entity';

@Entity('agent_profits')
export class AgentProfit {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id' })
  adminId: number;

  @Column({ name: 'agent_id' })
  agentId: number;

  @Column({ name: 'target_month', type: 'date' })
  targetMonth: Date;

  @Column({ name: 'order_profit', type: 'int', default: 0 })
  orderProfit: number;

  @Column({ name: 'bonus_profit', type: 'int', default: 0 })
  bonusProfit: number;

  @Column({
    name: 'bonus_price_payment_completd_at',
    type: 'datetime',
    nullable: true,
  })
  bonusPricePaymentCompletedAt: Date;

  @Column({ name: 'file_id', type: 'int', nullable: true })
  fileId: number;

  @Column({ name: 'mail_send_on', type: 'datetime', nullable: true })
  mailSendOn: Date;

  @Column({ name: 'transfer_date', type: 'date', nullable: true })
  transferDate: Date;

  @Column({
    name: 'profit',
    type: 'double',
    precision: 10,
    scale: 2,
    default: 0,
  })
  profit: number;

  @Column({
    name: 'remark',
    type: 'text',
    nullable: true,
  })
  remark: string;

  @ManyToOne(() => Agent, (agent) => agent.agentProfits)
  @JoinColumn({ name: 'agent_id' })
  agent: Agent;

  @Column({ name: 'is_enabled', type: 'tinyint', width: 1, default: 1 })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at', nullable: true })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt: Date;
}
