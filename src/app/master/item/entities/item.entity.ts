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
import { ItemCategory } from './item-category.entity';
import { ItemVariation } from './item-variation.entity';
import { ItemAttribute } from './item-attribute.entity';
import { ItemItemLabel } from './item-item-label.entity';
import { OrderSale } from '../../../order/entities/order-sale.entity';
import { OrderItem } from '../../../order/entities/order-item.entity';
import { ItemUserVoice } from './item-user-voice.entity';
import { ItemOption } from './item-option.entity';
import { ItemStatus } from './item-status.entity';
import { ShippingMethod } from '../../shipping-method/entities/shipping-method.entity';
import { ItemUserSubscribed } from './item-user-subscribed.entity';

@Entity('items')
export class Item {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ length: 255, comment: 'Product Name' })
  name: string;

  @Column({
    length: 255,
    nullable: true,
    comment: 'Service ID (for migration from old Passukuru system)',
  })
  service_id: string;

  @Column({ length: 255, nullable: true, comment: 'Stripe Product ID' })
  stripe_product_id: string;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Original Product Description',
  })
  description_original: string;

  @Column({ type: 'int', comment: 'Sort Order' })
  sort_no: number;

  @Column({ type: 'int', comment: 'Cart Button Type ID' })
  cart_button_type_id: number;

  @Column({ type: 'boolean', comment: 'Quantity Display Flag' })
  is_quantity_displayed: boolean;

  @Column({ type: 'boolean', comment: 'Stock Management' })
  is_stock_management: boolean;

  @Column({ type: 'boolean', comment: 'Sales Stop Flag' })
  is_stopped: boolean;

  @Column({ type: 'boolean', comment: 'Hidden Flag' })
  is_hidden: boolean;

  @Column({ type: 'boolean', comment: 'Variation Flag' })
  is_variation: boolean;

  @Column({ type: 'boolean', comment: 'Subscription Purchase Flag' })
  is_subscription: boolean;

  @Column({
    name: 'is_available_installment',
    type: 'boolean',
    comment: 'Available Installment Flag',
  })
  is_available_installment: boolean;

  @Column({ type: 'int', nullable: true, comment: 'Membership Cycle ID' })
  membership_cycle_id: number;

  @Column({ type: 'text', nullable: true, comment: 'Delivery Estimate' })
  delivery: string;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Customer Message (Order Email Content)',
  })
  remarks: string;

  @Column({ type: 'text', nullable: true, comment: 'Product Delivery Time' })
  product_delivery_time: string;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Payment Method and Timing',
  })
  payment_method_and_timing: string;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'About Returns, Exchanges, Cancellations',
  })
  about_returns_exchanges_cancellations: string;

  @Column({ type: 'text', nullable: true, comment: 'Return Deadline' })
  return_date: string;

  @Column({ type: 'text', nullable: true, comment: 'Return Shipping Cost' })
  return_shipping: string;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Other Product Information',
  })
  product_information_etc: string;

  @Column({ length: 255, nullable: true, comment: 'Company Name' })
  company: string;

  @Column({ length: 255, nullable: true, comment: 'Location/Address' })
  division: string;

  @Column({ type: 'text', nullable: true, comment: 'Phone Number' })
  tel: string;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'Representative/Manager Name',
  })
  manager_name: string;

  @Column({
    nullable: true,
    comment: 'Membership Period Type ID',
  })
  member_period_type_id: number;

  @Column({
    nullable: true,
    comment:
      'Profit Level Count (null=> No reward, 0=> Retailer, 1=> Higher-level store (1st tier), 2=> Higher-level store (2nd tier))',
  })
  profit_level_count: number;

  @Column({
    nullable: true,
    comment: 'Shipping Method ID',
  })
  shipping_method_id: number;

  @Column({ length: 255, nullable: true, comment: 'Contact Person Email' })
  contact_email: string;

  @Column({ type: 'longtext', nullable: true, comment: 'Product Summary' })
  summary: string;

  @Column({ type: 'text', nullable: true, comment: 'Product Summary (Short)' })
  short_summary: string;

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

  @DeleteDateColumn({
    name: 'deleted_at',
    comment: 'Logical Deletion Date/Time',
  })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.items)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => ItemCategory, (itemCategory) => itemCategory.item)
  itemCategories: ItemCategory[];

  @OneToMany(() => ItemVariation, (itemVariation) => itemVariation.item)
  itemVariations: ItemVariation[];

  @OneToMany(() => ItemAttribute, (itemAttribute) => itemAttribute.item)
  itemAttributes: ItemAttribute[];

  @OneToMany(() => ItemItemLabel, (itemItemLabel) => itemItemLabel.item)
  itemItemLabels: ItemItemLabel[];

  @OneToMany(() => OrderSale, (orderSale) => orderSale.item)
  orderSales: OrderSale[];

  @OneToMany(() => OrderItem, (orderItem) => orderItem.item)
  orderItems: OrderItem[];

  @OneToMany(() => ItemUserVoice, (itemUserVoice) => itemUserVoice.item)
  itemUserVoices: ItemUserVoice[];

  @OneToMany(() => ItemOption, (itemOption) => itemOption.item)
  itemOptions: ItemOption[];

  @OneToMany(() => ItemStatus, (itemStatus) => itemStatus.item)
  itemStatuses: ItemStatus[];

  @ManyToOne(() => ShippingMethod, (shippingMethod) => shippingMethod.items)
  @JoinColumn({ name: 'shipping_method_id' })
  shippingMethod: ShippingMethod;

  @OneToMany(
    () => ItemUserSubscribed,
    (itemUserSubscribed) => itemUserSubscribed.item,
  )
  itemUserSubscribed: ItemUserSubscribed[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
