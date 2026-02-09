import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Item } from './item.entity';
import { User } from '../../../auth/entities/user.entity';
import { Order } from '../../../order/entities/order.entity';
import { ItemSubscriptionStatusEnum } from '../enums/item-subscription-status-enum';

@Entity('item_user_subscribed')
export class ItemUserSubscribed {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'item_id', comment: 'Item ID' })
  itemId: number;

  @Column({ name: 'user_id', comment: 'User ID' })
  userId: number;

  @Column({ name: 'order_id', comment: 'Order ID' })
  orderId: number;

  @Column({ name: 'order_payment_id', comment: 'Order payment ID' })
  orderPaymentId: number;

  @Column({ name: 'last_payment_at', comment: 'Last payment at' })
  lastPaymentAt: Date;

  @Column({ name: 'start_date', comment: 'Start date' })
  startDate: Date;

  @Column({ name: 'end_date', comment: 'End date' })
  endDate: Date;

  @Column({
    name: 'status_id',
    comment: 'Status ID',
    type: 'enum',
    enum: ItemSubscriptionStatusEnum,
  })
  statusId: ItemSubscriptionStatusEnum;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  @ManyToOne(() => Item, (item) => item.itemUserSubscribed)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  @ManyToOne(() => User, (user) => user.itemUserSubscribed)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Order, (order) => order.itemUserSubscribed)
  @JoinColumn({ name: 'order_id' })
  order: Order;
}
