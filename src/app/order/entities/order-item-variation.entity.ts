import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Admin } from '../../auth/entities/admin.entity';
import { OrderItem } from './order-item.entity';
import { ItemVariation } from '../../master/item/entities/item-variation.entity';
import { OrderItemVariationItemOptionValue } from './order-item-variation-item-option-value.entity';

@Entity('order_item_variations')
export class OrderItemVariation {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({ name: 'admin_id', comment: '管理者ID' })
  adminId: number;

  @Column({ name: 'order_item_id', comment: '注文アイテムID' })
  orderItemId: number;

  @Column({ name: 'item_variation_id', comment: 'アイテムバリエーションID' })
  itemVariationId: number;

  @Column({ type: 'int', default: 1, comment: '数量' })
  quantity: number;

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
  @ManyToOne(() => Admin, (admin) => admin.orderItemVariations)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => OrderItem, (orderItem) => orderItem.orderItemVariations)
  @JoinColumn({ name: 'order_item_id' })
  orderItem: OrderItem;

  @ManyToOne(
    () => ItemVariation,
    (itemVariation) => itemVariation.orderItemVariations,
  )
  @JoinColumn({ name: 'item_variation_id' })
  itemVariation: ItemVariation;

  @OneToMany(
    () => OrderItemVariationItemOptionValue,
    (orderItemVariationItemOptionValue) =>
      orderItemVariationItemOptionValue.orderItemVariation,
  )
  orderItemVariationItemOptionValues: OrderItemVariationItemOptionValue[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
