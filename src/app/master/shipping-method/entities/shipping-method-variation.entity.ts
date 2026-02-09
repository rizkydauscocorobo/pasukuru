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
import { OrderItem } from '../../../order/entities/order-item.entity';
import { ShippingMethod } from './shipping-method.entity';

@Entity('shipping_method_variations')
export class ShippingMethodVariation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id' })
  adminId: number;

  @Column({ name: 'shipping_method_id' })
  shippingMethodId: number;

  @Column({ length: 255 })
  name: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  price: number;

  @Column({ type: 'boolean', default: true, name: 'is_enabled' })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relationships
  @ManyToOne(() => Admin, (admin) => admin.shippingMethodVariations)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.shippingMethodVariation)
  orderItems: OrderItem[];

  @ManyToOne(
    () => ShippingMethod,
    (shippingMethod) => shippingMethod.variations,
  )
  @JoinColumn({ name: 'shipping_method_id' })
  shippingMethod: ShippingMethod;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
