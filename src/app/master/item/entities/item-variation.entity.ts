import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  JoinColumn,
} from 'typeorm';
import { Admin } from '../../../auth/entities/admin.entity';
import { Item } from './item.entity';
import { ItemVariationItemAttributeValue } from './item-variation-item-attribute-value.entity';
import { OrderSale } from '../../../order/entities/order-sale.entity';
import { OrderProfit } from '../../../order/entities/order-profit.entity';
import { OrderItemVariation } from '../../../order/entities/order-item-variation.entity';
import { Agent } from '../../agent/entities/agent.entity';
import { ItemVariationImage } from './item-variation-image.entity';
import { ItemVariationProfit } from './item-variation-profit.entity';

@Entity('item_variations')
export class ItemVariation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'item_id', comment: 'Item ID' })
  itemId: number;

  @Column({
    length: 255,
    nullable: true,
    comment: 'Stripe Price ID',
  })
  stripe_price_id: string;

  @Column({
    length: 255,
    nullable: true,
    comment: 'Variation Name (e.g., White /)',
  })
  name: string;

  @Column({
    length: 255,
    nullable: true,
    comment: 'Stock Keeping Unit',
  })
  sku: string;

  @Column({
    type: 'int',
    nullable: true,
    comment: 'Tax-included selling price',
  })
  price: number;

  @Column({
    type: 'int',
    nullable: true,
    comment: 'Initial cost',
  })
  initial_price: number;

  @Column({
    type: 'int',
    nullable: true,
    comment: 'Cost price',
  })
  cost: number;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Short summary',
  })
  short_summary: string;

  @Column({
    nullable: true,
    comment: 'Membership Period Type ID',
  })
  member_period_type_id: number;

  @Column({
    type: 'int',
    nullable: true,
    comment: 'Total reward amount',
  })
  total_profit: number;

  @Column({
    type: 'int',
    nullable: true,
    comment: 'Purchase price',
  })
  purchase_price: number;

  @Column({
    type: 'bigint',
    nullable: true,
    comment: 'Purchase Agent ID',
  })
  purchase_agent_id: number;

  @Column({
    type: 'boolean',
    default: true,
    comment: 'Enabled Flag / Logical Deletion is separate',
  })
  is_enabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemVariations)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Item, (item) => item.itemVariations)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  @ManyToOne(() => Agent, (agent) => agent.itemVariations)
  @JoinColumn({ name: 'purchase_agent_id' })
  purchaseAgent: Agent;

  @OneToMany(
    () => ItemVariationItemAttributeValue,
    (itemVariationItemAttributeValue) =>
      itemVariationItemAttributeValue.itemVariation,
  )
  itemVariationItemAttributeValues: ItemVariationItemAttributeValue[];

  @OneToMany(() => OrderSale, (orderSale) => orderSale.itemVariation)
  orderSales: OrderSale[];

  @OneToMany(() => OrderProfit, (orderProfit) => orderProfit.itemVariation)
  orderProfits: OrderProfit[];

  @OneToMany(
    () => OrderItemVariation,
    (orderItemVariation) => orderItemVariation.itemVariation,
  )
  orderItemVariations: OrderItemVariation[];

  @OneToMany(
    () => ItemVariationImage,
    (itemVariationImage) => itemVariationImage.itemVariation,
  )
  itemVariationImages: ItemVariationImage[];

  @OneToMany(
    () => ItemVariationProfit,
    (itemVariationProfit) => itemVariationProfit.itemVariation,
  )
  itemVariationProfits: ItemVariationProfit[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
