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
import { OrderSale } from '../../../order/entities/order-sale.entity';
import { ItemOption } from './item-option.entity';
import { OrderItemVariationItemOptionValue } from '../../../order/entities/order-item-variation-item-option-value.entity';

@Entity('item_option_values')
export class ItemOptionValue {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'item_option_id', comment: 'Item Option ID' })
  itemOptionId: number;

  @Column({ length: 255, comment: 'Option Value Name' })
  name: string;

  @Column({ type: 'int', comment: 'Price' })
  price: number;

  @Column({
    name: 'is_enabled',
    type: 'boolean',
    default: true,
    comment: 'Enabled Flag / Logical Deletion is separate',
  })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemOptionValues)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => ItemOption, (itemOption) => itemOption.itemOptionValues)
  @JoinColumn({ name: 'item_option_id' })
  itemOption: ItemOption;

  @OneToMany(() => OrderSale, (orderSale) => orderSale.itemOptionValue)
  orderSales: OrderSale[];

  @OneToMany(
    () => OrderItemVariationItemOptionValue,
    (orderItemVariationItemOptionValue) =>
      orderItemVariationItemOptionValue.itemOptionValue,
  )
  orderItemVariationItemOptionValues: OrderItemVariationItemOptionValue[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
