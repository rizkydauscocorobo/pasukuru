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

@Entity('order_payments')
export class OrderPayment {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'order_id', comment: 'Order ID' })
  orderId: number;

  @Column({
    name: 'stripe_session_id',
    nullable: true,
    comment: 'Stripe Session ID',
  })
  stripeSessionId: string;

  @Column({
    name: 'stripe_payment_intent_id',
    nullable: true,
    comment: 'Stripe Payment Intent ID',
  })
  stripePaymentIntentId: string;

  @Column({
    name: 'stripe_customer_id',
    nullable: true,
    comment: 'Stripe Customer ID',
  })
  stripeCustomerId: string;

  @Column({
    name: 'stripe_payment_method_id',
    nullable: true,
    comment: 'Stripe Payment Method ID',
  })
  stripePaymentMethodId: string;

  @Column({ type: 'int', comment: 'Payment amount' })
  amount: number;

  @Column({
    name: 'paid_at',
    type: 'datetime',
    nullable: true,
    comment: 'Payment completion date and time',
  })
  paidAt: Date;

  @Column({
    name: 'installment_number',
    type: 'int',
    nullable: true,
    comment: 'Installment number',
  })
  installmentNumber: number;

  @Column({
    name: 'installment_amount',
    type: 'int',
    nullable: true,
    comment: 'Installment amount',
  })
  installmentAmount: number;

  @Column({
    name: 'installment_due_date',
    type: 'datetime',
    nullable: true,
    comment: 'Installment due date',
  })
  installmentDueDate: Date;

  @Column({
    name: 'installment_paid_status',
    type: 'int',
    nullable: true,
    comment: 'Installment paid status',
  })
  installmentPaidStatus: number;

  @Column({
    name: 'fail_reason',
    type: 'text',
    nullable: true,
    comment: 'Failure reason',
  })
  failReason: string;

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
  @ManyToOne(() => Admin, (admin) => admin.orderPayments)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Order, (order) => order.orderPayments)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }

  // Business logic methods
  isPaid(): boolean {
    return !!this.paidAt;
  }

  isFailed(): boolean {
    return !!this.failReason;
  }
}
