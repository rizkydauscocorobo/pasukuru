import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { Admin } from '../../auth/entities/admin.entity';
import { Page } from '../../master/page/entities/page.entity';
import { User } from '../../auth/entities/user.entity';
import { Member } from '../../master/member/entities/member.entity';
import { Agent } from '../../master/agent/entities/agent.entity';
import { OrderItem } from './order-item.entity';
import { OrderSale } from './order-sale.entity';
import { OrderCost } from './order-cost.entity';
import { OrderProfit } from './order-profit.entity';
import { OrderPayment } from './order-payment.entity';
import { OrderLog } from './order-log.entity';
import { MembershipPeriodEnum } from 'src/app/master/item/enums/membership-period-enum';
import { MembershipCycleEnum } from 'src/app/master/item/enums/membership-cycle-enum';
import { ItemUserSubscribed } from '../../master/item/entities/item-user-subscribed.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'page_id', nullable: true, comment: 'Source page ID' })
  pageId: number;

  @Column({
    name: 'subscription_parent_order_id',
    nullable: true,
    comment: 'Subscription parent order ID',
  })
  subscriptionParentOrderId: number;

  // subscription_id removed: not present in DB

  @Column({ name: 'user_id', comment: 'User ID' })
  userId: number;

  @Column({ nullable: true, comment: 'Project name' })
  name: string;

  @Column({ name: 'member_id', nullable: true, comment: 'Assignee ID' })
  memberId: number;

  @Column({ name: 'agent_id', nullable: true, comment: 'Sales agent ID' })
  agentId: number;

  @Column({ name: 'status_type_id', type: 'int', comment: 'Order status' })
  statusTypeId: number;

  @Column({
    name: 'order_user_company_name',
    nullable: true,
    comment: 'Buyer company name',
  })
  orderUserCompanyName: string;

  @Column({ name: 'order_user_name', nullable: true, comment: 'Buyer name' })
  orderUserName: string;

  @Column({
    name: 'order_user_name_kana',
    nullable: true,
    comment: 'Buyer name (Kana)',
  })
  orderUserNameKana: string;

  @Column({
    name: 'order_user_post_code',
    nullable: true,
    comment: 'Buyer postal code',
  })
  orderUserPostCode: string;

  // order_user_zip removed: not present in DB

  @Column({
    name: 'order_user_pref_type_id',
    type: 'bigint',
    nullable: true,
    comment: 'Buyer prefecture',
  })
  orderUserPrefTypeId: number;

  @Column({
    name: 'order_user_address',
    nullable: true,
    comment: 'Buyer address',
  })
  orderUserAddress: string;

  // order_user_address1 removed: not present in DB

  // order_user_address2 removed: not present in DB

  @Column({
    name: 'order_user_tel',
    nullable: true,
    comment: 'Buyer phone number',
  })
  orderUserTel: string;

  @Column({
    name: 'order_user_email',
    nullable: true,
    comment: 'Buyer email address',
  })
  orderUserEmail: string;

  @Column({
    name: 'order_user_date_of_birth',
    type: 'date',
    nullable: true,
    comment: 'Buyer date of birth',
  })
  orderUserDateOfBirth: Date;

  @Column({
    name: 'introducer_name',
    nullable: true,
    comment: 'Referrer name',
  })
  introducerName: string;

  @Column({ type: 'text', nullable: true, comment: 'Memo' })
  memo: string;

  // order_user_memo removed: not present in DB

  @Column({
    name: 'payment_price',
    type: 'int',
    nullable: true,
    comment: 'Payment amount',
  })
  paymentPrice: number;

  @Column({
    name: 'payment_at',
    type: 'datetime',
    nullable: true,
    comment: 'Payment date and time',
  })
  paymentAt: Date;

  @Column({
    name: 'is_subscription',
    type: 'boolean',
    default: false,
    comment: 'Subscription flag',
  })
  isSubscription: boolean;

  @Column({
    name: 'is_installment',
    type: 'boolean',
    default: false,
    comment: 'Installment flag',
  })
  isInstallment: boolean;

  @Column({
    name: 'installment_cycle_id',
    type: 'int',
    nullable: true,
    comment: 'Installment cycle ID',
  })
  installmentCycleId: number;

  @Column({
    name: 'next_payment_due',
    type: 'datetime',
    nullable: true,
    comment: 'Next payment due date for subscription orders',
  })
  nextPaymentDue: Date;

  @Column({
    name: 'payment_method_type_id',
    type: 'int',
    comment: 'Payment method',
  })
  paymentMethodTypeId: number;

  @Column({
    name: 'tracking_number',
    nullable: true,
    comment: 'Shipment tracking number',
  })
  trackingNumber: string;

  @Column({
    name: 'delivery_date',
    nullable: true,
    comment: 'Scheduled delivery date',
  })
  deliveryDate: string;

  @Column({
    name: 'hope_contact_date',
    nullable: true,
    comment: 'Preferred contact date and time',
  })
  hopeContactDate: string;

  @Column({
    name: 'applicant_contact_name',
    nullable: true,
    comment: 'Applicant contact person name',
  })
  applicantContactName: string;

  @Column({ type: 'text', nullable: true, comment: 'Inquiry content' })
  content: string;

  @Column({
    name: 'requested_domain_id',
    nullable: true,
    comment: 'Requested domain ID',
  })
  requestedDomain: string;

  @Column({
    name: 'is_subscription_active',
    type: 'boolean',
    default: false,
    comment: 'Subscription active flag',
  })
  isSubscriptionActive: boolean;

  @Column({
    name: 'recurring_payment_status_id',
    type: 'int',
    nullable: true,
    comment: 'Recurring payment status ID',
  })
  recurringPaymentStatusId: number;

  @Column({
    name: 'stripe_checkout_session_url',
    nullable: true,
    type: 'text',
    comment: 'Stripe checkout session URL',
  })
  stripeCheckoutSessionUrl: string;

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

  @DeleteDateColumn({ name: 'deleted_at', comment: 'Logical deletion' })
  deletedAt: Date;

  // Relationships
  @ManyToOne(() => Admin, (admin) => admin.id)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Page, (page) => page.orders)
  @JoinColumn({ name: 'page_id' })
  page: Page;

  @ManyToOne(() => Order, (order) => order.subscriptionChildOrders)
  @JoinColumn({ name: 'subscription_parent_order_id' })
  subscriptionParentOrder: Order;

  @OneToMany(() => Order, (order) => order.subscriptionParentOrder)
  subscriptionChildOrders: Order[];

  @ManyToOne(() => User, (user) => user.orders)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Member, (member) => member.orders)
  @JoinColumn({ name: 'member_id' })
  member: Member;

  @ManyToOne(() => Agent, (agent) => agent.orders)
  @JoinColumn({ name: 'agent_id' })
  agent: Agent;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order)
  orderItems: OrderItem[];

  @OneToMany(() => OrderSale, (orderSale) => orderSale.order)
  orderSales: OrderSale[];

  @OneToMany(() => OrderCost, (orderCost) => orderCost.order)
  orderCosts: OrderCost[];

  @OneToMany(() => OrderProfit, (orderProfit) => orderProfit.order)
  orderProfits: OrderProfit[];

  @OneToMany(() => OrderPayment, (orderPayment) => orderPayment.order)
  orderPayments: OrderPayment[];

  @OneToMany(() => OrderLog, (orderLog) => orderLog.order)
  orderLogs: OrderLog[];

  @OneToMany(
    () => ItemUserSubscribed,
    (itemUserSubscribed) => itemUserSubscribed.order,
  )
  itemUserSubscribed: ItemUserSubscribed[];

  // Virtual properties
  get encryptId(): string {
    // This would need to be implemented with a proper encryption library
    return Buffer.from(this.id.toString()).toString('base64');
  }

  get statusTypeLabel(): string {
    // This would typically map to a status type enum or lookup table
    const statusLabels = {
      1: '注文受付',
      2: '処理中',
      3: '発送済み',
      4: '完了',
      5: 'キャンセル',
    };
    return statusLabels[this.statusTypeId] || '不明';
  }

  get paymentMethodTypeLabel(): string {
    // This would typically map to a payment method type enum or lookup table
    const paymentMethodLabels = {
      1: 'クレジットカード',
      2: '銀行振込',
      3: 'コンビニ決済',
      4: '代金引換',
      5: 'PayPal',
    };
    return paymentMethodLabels[this.paymentMethodTypeId] || '不明';
  }

  // Business logic methods
  getTotalSalePrice(): number {
    if (!this.orderSales) return 0;
    return this.orderSales.reduce((total, sale) => {
      return total + sale.price * sale.quantity;
    }, 0);
  }

  getTotalCostPrice(): number {
    if (!this.orderCosts) return 0;
    return this.orderCosts.reduce((total, cost) => {
      return total + cost.cost * cost.quantity;
    }, 0);
  }

  getTotalProfitPrice(): number {
    if (!this.orderProfits) return 0;
    return this.orderProfits.reduce((total, profit) => {
      return total + profit.profit * profit.quantity;
    }, 0);
  }

  getUserAllName(): string {
    return `${this.orderUserCompanyName || ''} ${this.orderUserName || ''}`.trim();
  }

  isEtcInfo(): boolean {
    return !!(
      this.orderUserDateOfBirth ||
      this.introducerName ||
      this.hopeContactDate ||
      this.content
    );
  }

  getProductName(orderItem: OrderItem): string {
    return orderItem.orderItemVariations
      .map((orderItemVariation) => {
        return orderItemVariation.itemVariation.item.name;
      })
      .join(', ');
  }

  getProductBilingCycle(): MembershipPeriodEnum {
    if (!this.orderSales) return null;
    const billingCycles = this.orderItems.map((orderItem) => {
      return orderItem.item.member_period_type_id;
    });
    return billingCycles[0];
  }

  getItemFixedTermMembershipCycle(): MembershipCycleEnum {
    if (!this.orderItems) return null;
    return this.orderItems.map((orderItem) => {
      return orderItem.item.membership_cycle_id;
    })[0];
  }
}
