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
import { Item } from '../../master/item/entities/item.entity';
import { ItemVariation } from '../../master/item/entities/item-variation.entity';
import { ItemOptionValue } from '../../master/item/entities/item-option-value.entity';

@Entity('order_sales')
export class OrderSale {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'order_id', comment: 'Order ID' })
  orderId: number;

  @Column({ comment: 'Sale name' })
  name: string;

  @Column({ type: 'int', default: 0, comment: 'Amount' })
  price: number;

  @Column({ type: 'int', default: 1, comment: 'Quantity' })
  quantity: number;

  @Column({
    name: 'is_subscription',
    type: 'boolean',
    default: false,
    comment: 'Subscription flag',
  })
  isSubscription: boolean;

  @Column({
    name: 'item_id',
    type: 'int',
    nullable: true,
    comment: 'Item ID',
  })
  itemId: number;

  @Column({
    name: 'item_variation_id',
    type: 'int',
    nullable: true,
    comment: 'Item variation ID',
  })
  itemVariationId: number;

  @Column({
    name: 'item_option_value_id',
    type: 'int',
    nullable: true,
    comment: 'Item option value ID',
  })
  itemOptionValueId: number;

  @Column({
    name: 'sale_type_id',
    type: 'int',
    default: 999,
    comment: 'Sale type ID',
  })
  saleTypeId: number;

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
  @ManyToOne(() => Admin, (admin) => admin.orderSales)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Order, (order) => order.orderSales)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ManyToOne(() => Item, (item) => item.orderSales)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  @ManyToOne(() => ItemVariation, (itemVariation) => itemVariation.orderSales)
  @JoinColumn({ name: 'item_variation_id' })
  itemVariation: ItemVariation;

  @ManyToOne(
    () => ItemOptionValue,
    (itemOptionValue) => itemOptionValue.orderSales,
  )
  @JoinColumn({ name: 'item_option_value_id' })
  itemOptionValue: ItemOptionValue;

  // Business logic methods
  subtotal(): number {
    return this.price * this.quantity;
  }
}
