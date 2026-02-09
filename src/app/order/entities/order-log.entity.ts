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
import { OrderLogTypeEnum } from '../enum/order-log-type.enum';

@Entity('order_logs')
export class OrderLog {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'order_id', comment: 'Order ID' })
  orderId: number;

  @Column({ name: 'log_type_id', type: 'int', comment: 'Log type' })
  logTypeId: OrderLogTypeEnum;

  @Column({ type: 'text', nullable: true })
  message: string;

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
  @ManyToOne(() => Admin, (admin) => admin.id)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Order, (order) => order.orderLogs)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
