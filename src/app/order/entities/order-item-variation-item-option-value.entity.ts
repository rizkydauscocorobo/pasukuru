import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { OrderItemVariation } from './order-item-variation.entity';
import { ItemOptionValue } from '../../master/item/entities/item-option-value.entity';
import { Admin } from '../../auth/entities/admin.entity';

@Entity('order_item_variation_item_option_values')
export class OrderItemVariationItemOptionValue {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'admin_id',
    comment: '管理者ID',
  })
  adminId: number;

  @Column({
    name: 'order_item_variation_id',
    comment: '注文アイテムバリエーションID',
  })
  orderItemVariationId: number;

  @Column({
    name: 'item_option_value_id',
    comment: 'アイテムオプション値ID',
  })
  itemOptionValueId: number;

  @Column({
    name: 'is_enabled',
    comment: '有効フラグ',
  })
  isEnabled: boolean;

  @CreateDateColumn({
    name: 'created_at',
    comment: '作成日時',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    comment: '更新日時',
  })
  updatedAt: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    comment: '削除日時',
  })
  deletedAt: Date;

  @ManyToOne(() => Admin, (admin) => admin.orderItemVariationItemOptionValues)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(
    () => OrderItemVariation,
    (orderItemVariation) =>
      orderItemVariation.orderItemVariationItemOptionValues,
  )
  @JoinColumn({ name: 'order_item_variation_id' })
  orderItemVariation: OrderItemVariation;

  @ManyToOne(
    () => ItemOptionValue,
    (orderItemVariation) =>
      orderItemVariation.orderItemVariationItemOptionValues,
  )
  @JoinColumn({ name: 'item_option_value_id' })
  itemOptionValue: ItemOptionValue;
}
