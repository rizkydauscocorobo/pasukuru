import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  OneToOne,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Domain } from '../../master/domain/entities/domain.entity';
import { Item } from '../../master/item/entities/item.entity';
import { ItemCategory } from '../../master/item/entities/item-category.entity';
import { ItemVariation } from '../../master/item/entities/item-variation.entity';
import { ItemAttribute } from '../../master/item/entities/item-attribute.entity';
import { ItemAttributeValue } from '../../master/item/entities/item-attribute-value.entity';
import { ItemVariationItemAttributeValue } from '../../master/item/entities/item-variation-item-attribute-value.entity';
import { ItemItemLabel } from '../../master/item/entities/item-item-label.entity';
import { ItemLabel } from '../../master/item-label/entities/item-label.entity';
import { Category } from '../../master/category/entities/category.entity';
import { Order } from '../../order/entities/order.entity';
import { OrderItem } from '../../order/entities/order-item.entity';
import { OrderSale } from '../../order/entities/order-sale.entity';
import { OrderCost } from '../../order/entities/order-cost.entity';
import { OrderProfit } from '../../order/entities/order-profit.entity';
import { OrderPayment } from '../../order/entities/order-payment.entity';
import { OrderLog } from '../../order/entities/order-log.entity';
import { Member } from '../../master/member/entities/member.entity';
import { Agent } from '../../master/agent/entities/agent.entity';
import { Page } from '../../master/page/entities/page.entity';
import { ItemOptionValue } from '../../master/item/entities/item-option-value.entity';
import { OrderItemVariation } from '../../order/entities/order-item-variation.entity';
import { ItemStatus } from '../../master/item/entities/item-status.entity';
import { ShippingMethodVariation } from '../../master/shipping-method/entities/shipping-method-variation.entity';
import { ShippingMethod } from 'src/app/master/shipping-method/entities/shipping-method.entity';
import { ItemUserVoice } from '../../master/item/entities/item-user-voice.entity';
import { ItemVariationImage } from '../../master/item/entities/item-variation-image.entity';
import { ItemVariationProfit } from '../../master/item/entities/item-variation-profit.entity';
import { ItemOption } from '../../master/item/entities/item-option.entity';
import { OrderItemVariationItemOptionValue } from '../../order/entities/order-item-variation-item-option-value.entity';
import { Attribute } from '../../master/attribute/entities/attribute.entity';

@Entity('admins')
export class Admin {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ unique: true, comment: 'Email address for login' })
  email: string;

  @Column({ comment: 'Password (hashed)' })
  password: string;

  @Column({ comment: 'Business name', nullable: true })
  businessName: string;

  @Column({ comment: 'Business address', nullable: true })
  businessAddress: string;

  @Column({ nullable: true, comment: 'Selling type' })
  sellingType: 'NEW GOODS' | 'USED GOODS';

  @Column({
    name: 'stripe_secret_key',
    nullable: true,
    comment: 'Stripe secret key',
  })
  stripeSecretKey: string;

  @Column({
    name: 'avatar_image_file_id',
    nullable: true,
    comment: 'Avatar image file ID',
  })
  avatarImageFileId: number;

  @Column({
    name: 'shop_logo_file_id',
    nullable: true,
    comment: 'Shop logo file ID',
  })
  shopLogoFileId: number;

  @Column({
    name: 'contact_email',
    nullable: true,
    comment: 'Contact email address',
  })
  contactEmail: string;

  @Column({
    name: 'contact_phone_number',
    nullable: true,
    comment: 'Contact phone number',
  })
  contactPhoneNumber: string;

  @Column({
    name: 'representative_name',
    nullable: true,
    comment: 'Representative name',
  })
  representativeName: string;

  @Column({
    name: 'product_delivery_time',
    type: 'text',
    nullable: true,
    comment: 'Product delivery time text',
  })
  productDeliveryTime: string;

  @Column({
    name: 'payment_method_and_timing',
    type: 'text',
    nullable: true,
    comment: 'Payment method and timing text',
  })
  paymentMethodAndTiming: string;

  @Column({
    name: 'about_returns_exchanges_cancellations',
    type: 'text',
    nullable: true,
    comment: 'About returns, exchanges, and cancellations text',
  })
  aboutReturnsExchangesCancellations: string;

  @Column({
    name: 'return_date',
    type: 'text',
    nullable: true,
    comment: 'Payment method and timing text',
  })
  returnDate: string;

  @Column({
    name: 'return_shipping',
    type: 'text',
    nullable: true,
    comment: 'Payment method and timing text',
  })
  returnShipping: string;

  @Column({
    name: 'product_information_etc',
    type: 'text',
    nullable: true,
    comment: 'Product information and etc text',
  })
  productInformationEtc: string;

  @Column({
    name: 'secondhand_dealer',
    type: 'text',
    nullable: true,
    comment: 'Product information and etc text',
  })
  secondhandDealer: string;

  @Column({
    name: 'max_page',
    default: 20,
    comment: 'Max page number',
  })
  maxPage: number;

  @Column({
    name: 'is_setup_completed',
    default: false,
    comment: 'Setup completed flag',
  })
  isSetupCompleted: boolean;

  @Column({
    name: 'setup_status',
    default: 1,
    comment: 'Setup status',
  })
  setupStatus: number;

  @Column({
    name: 'is_enabled',
    default: true,
    comment: 'Active flag / logical deletion is separate',
  })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: 'Logical deletion' })
  deletedAt: Date;

  // Relations
  @OneToMany(() => User, (user) => user.admin)
  users: User[];

  @OneToMany(() => Category, (category) => category.admin)
  categories: Category[];

  // Item-related relationships
  @OneToMany(() => Item, (item) => item.admin)
  items: Item[];

  @OneToMany(() => ItemCategory, (itemCategory) => itemCategory.admin)
  itemCategories: ItemCategory[];

  @OneToMany(() => ItemVariation, (itemVariation) => itemVariation.admin)
  itemVariations: ItemVariation[];

  @OneToMany(() => ItemAttribute, (itemAttribute) => itemAttribute.admin)
  itemAttributes: ItemAttribute[];

  @OneToMany(() => Attribute, (attribute) => attribute.admin)
  attributes: Attribute[];

  @OneToMany(
    () => ItemAttributeValue,
    (itemAttributeValue) => itemAttributeValue.admin,
  )
  itemAttributeValues: ItemAttributeValue[];

  @OneToMany(
    () => ItemVariationItemAttributeValue,
    (itemVariationItemAttributeValue) => itemVariationItemAttributeValue.admin,
  )
  itemVariationItemAttributeValues: ItemVariationItemAttributeValue[];

  @OneToMany(() => ItemItemLabel, (itemItemLabel) => itemItemLabel.admin)
  itemItemLabels: ItemItemLabel[];

  @OneToMany(() => ItemLabel, (itemLabel) => itemLabel.admin)
  itemLabels: ItemLabel[];

  // Order-related relationships
  @OneToMany(() => Order, (order) => order.admin)
  orders: Order[];

  @OneToMany(() => OrderItem, (orderItem) => orderItem.admin)
  orderItems: OrderItem[];

  @OneToMany(() => OrderSale, (orderSale) => orderSale.admin)
  orderSales: OrderSale[];

  @OneToMany(() => OrderCost, (orderCost) => orderCost.admin)
  orderCosts: OrderCost[];

  @OneToMany(() => OrderProfit, (orderProfit) => orderProfit.admin)
  orderProfits: OrderProfit[];

  @OneToMany(() => OrderPayment, (orderPayment) => orderPayment.admin)
  orderPayments: OrderPayment[];

  @OneToMany(() => OrderLog, (orderLog) => orderLog.admin)
  orderLogs: OrderLog[];

  @OneToMany(() => Member, (member) => member.admin)
  members: Member[];

  @OneToMany(() => Agent, (agent) => agent.admin)
  agents: Agent[];

  @OneToMany(() => Page, (page) => page.admin)
  pages: Page[];

  @OneToMany(() => ItemOptionValue, (itemOptionValue) => itemOptionValue.admin)
  itemOptionValues: ItemOptionValue[];

  @OneToMany(
    () => OrderItemVariation,
    (orderItemVariation) => orderItemVariation.admin,
  )
  orderItemVariations: OrderItemVariation[];

  @OneToMany(() => ItemStatus, (itemStatus) => itemStatus.admin)
  itemStatuses: ItemStatus[];

  @OneToMany(
    () => ShippingMethodVariation,
    (shippingMethodVariation) => shippingMethodVariation.admin,
  )
  shippingMethodVariations: ShippingMethodVariation[];

  @OneToMany(() => ShippingMethod, (shippingMethod) => shippingMethod.admin)
  shippingMethods: ShippingMethod[];

  @OneToMany(() => ItemUserVoice, (itemUserVoice) => itemUserVoice.admin)
  itemUserVoices: ItemUserVoice[];

  @OneToMany(
    () => ItemVariationImage,
    (itemVariationImage) => itemVariationImage.admin,
  )
  itemVariationImages: ItemVariationImage[];

  @OneToMany(
    () => ItemVariationProfit,
    (itemVariationProfit) => itemVariationProfit.admin,
  )
  itemVariationProfits: ItemVariationProfit[];

  @OneToMany(() => ItemOption, (itemOption) => itemOption.admin)
  itemOptions: ItemOption[];

  @OneToMany(
    () => OrderItemVariationItemOptionValue,
    (orderItemVariationItemOptionValue) =>
      orderItemVariationItemOptionValue.admin,
  )
  orderItemVariationItemOptionValues: OrderItemVariationItemOptionValue[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }

  getAvatarSrc(): string {
    return '/images/agent_network/agency_mapping_1.svg';
  }
}
