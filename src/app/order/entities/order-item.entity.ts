import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { Admin } from '../../auth/entities/admin.entity';
import { Order } from './order.entity';
import { Item } from '../../master/item/entities/item.entity';
import { ItemStatus } from '../../master/item/entities/item-status.entity';
import { ShippingMethodVariation } from '../../master/shipping-method/entities/shipping-method-variation.entity';
import { OrderItemVariation } from './order-item-variation.entity';

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({ name: 'admin_id', comment: '管理者ID' })
  adminId: number;

  @Column({ name: 'order_id', comment: '注文ID' })
  orderId: number;

  @Column({ name: 'item_id', comment: 'アイテムID' })
  itemId: number;

  @Column({
    name: 'shipping_method_variation_id',
    nullable: true,
    comment: '配送方法バリエーションID',
  })
  shippingMethodVariationId: number;

  @Column({ name: 'item_status_id', comment: 'ステータスID' })
  itemStatusId: number;

  @Column({
    name: 'is_subscription',
    type: 'boolean',
    default: false,
    comment: 'サブスクリプションフラグ',
  })
  isSubscription: boolean;

  @Column({
    name: 'subscription_id',
    nullable: true,
    comment: 'サブスクリプションID',
  })
  subscriptionId: string;

  @Column({
    name: 'is_enabled',
    type: 'boolean',
    default: true,
    comment: '有効フラグ/論理削除は別',
  })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: '論理削除日時' })
  deletedAt: Date;

  // Relationships
  @ManyToOne(() => Admin, (admin) => admin.orderItems)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Order, (order) => order.orderItems)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ManyToOne(() => Item, (item) => item.orderItems)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  @ManyToOne(() => ItemStatus, (itemStatus) => itemStatus.orderItems)
  @JoinColumn({ name: 'item_status_id' })
  itemStatus: ItemStatus;

  @ManyToOne(
    () => ShippingMethodVariation,
    (shippingMethodVariation) => shippingMethodVariation.orderItems,
  )
  @JoinColumn({ name: 'shipping_method_variation_id' })
  shippingMethodVariation: ShippingMethodVariation;

  @OneToMany(
    () => OrderItemVariation,
    (orderItemVariation) => orderItemVariation.orderItem,
  )
  orderItemVariations: OrderItemVariation[];

  @OneToOne(
    () => OrderItemVariation,
    (orderItemVariation) => orderItemVariation.orderItem,
  )
  orderItemVariation: OrderItemVariation;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }

  // Business logic methods
  getTotalOrderItemVariationQuantity(): number {
    if (!this.orderItemVariations) return 0;
    return this.orderItemVariations.reduce((total, variation) => {
      return total + variation.quantity;
    }, 0);
  }
}
