import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { Admin } from '../../auth/entities/admin.entity';
import { Order } from './order.entity';
import { Agent } from '../../master/agent/entities/agent.entity';
import { ItemVariation } from '../../master/item/entities/item-variation.entity';

@Entity('order_profits')
export class OrderProfit {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'order_id', comment: 'Order ID' })
  orderId: number;

  @Column({ name: 'agent_id', comment: 'Agent ID' })
  agentId: number;

  @Column({
    name: 'profit_target_level',
    type: 'int',
    default: 0,
    comment: 'Reward target level (Seller: 0 / Superior: 1 / Top: 2)',
  })
  profitTargetLevel: number;

  @Column({ type: 'int', default: 0, comment: 'Profit amount' })
  profit: number;

  @Column({ type: 'int', default: 1, comment: 'Quantity' })
  quantity: number;

  @Column({
    name: 'item_variation_id',
    nullable: true,
    comment: 'Item variation ID',
  })
  itemVariationId: number;

  @Column({
    name: 'is_payment',
    type: 'boolean',
    default: false,
    comment: 'Payment flag (0: Unpaid / 1: Paid)',
  })
  isPayment: boolean;

  @Column({
    name: 'is_enabled',
    type: 'boolean',
    default: true,
    comment: 'Active flag (logical deletion handled separately)',
  })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    comment: 'Logical deletion timestamp',
  })
  deletedAt: Date;

  // Relationships
  @ManyToOne(() => Admin, (admin) => admin.orderProfits)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Order, (order) => order.orderProfits)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ManyToOne(() => Agent, (agent) => agent.orderProfits)
  @JoinColumn({ name: 'agent_id' })
  agent: Agent;

  @ManyToOne(() => ItemVariation, (itemVariation) => itemVariation.orderProfits)
  @JoinColumn({ name: 'item_variation_id' })
  itemVariation: ItemVariation;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }

  get profitTargetLevelLabel(): string {
    if (!this.profitTargetLevel) return '販売店';
    return `販売上位店（${this.profitTargetLevel}次）`;
  }

  // Business logic methods
  getTotalProfit(): number {
    return this.profit * this.quantity;
  }
}
