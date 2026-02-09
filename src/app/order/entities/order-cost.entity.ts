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

@Entity('order_costs')
export class OrderCost {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({ name: 'admin_id', comment: '管理者ID' })
  adminId: number;

  @Column({ name: 'order_id', comment: '注文ID' })
  orderId: number;

  @Column({ comment: '原価名称' })
  name: string;

  @Column({ type: 'int', default: 0, comment: '原価' })
  cost: number;

  @Column({ type: 'int', default: 1, comment: '数量' })
  quantity: number;

  @Column({
    name: 'is_enabled',
    type: 'boolean',
    default: true,
    comment: '有効フラグ/論理削除は別',
  })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: '論理削除日時' })
  deletedAt: Date;

  // Relationships
  @ManyToOne(() => Admin, (admin) => admin.id)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Order, (order) => order.orderCosts)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  // Business logic methods
  getTotalCost(): number {
    return this.cost * this.quantity;
  }
}
