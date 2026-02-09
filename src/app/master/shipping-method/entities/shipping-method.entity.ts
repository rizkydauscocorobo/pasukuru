import {
  Column,
  Entity,
  JoinColumn,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Admin } from '../../../auth/entities/admin.entity';
import { ShippingMethodVariation } from './shipping-method-variation.entity';
import { Item } from '../../item/entities/item.entity';

@Entity('shipping_methods')
export class ShippingMethod {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id' })
  adminId: number;

  @Column()
  name: string;

  @Column({ type: 'boolean', default: true, name: 'is_enabled' })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  @ManyToOne(() => Admin, (admin) => admin.shippingMethods)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => Item, (item) => item.shippingMethod)
  items: Item[];

  // Relationships
  @OneToMany(
    () => ShippingMethodVariation,
    (shippingMethodVariation) => shippingMethodVariation.shippingMethod,
  )
  variations: ShippingMethodVariation[];
}
