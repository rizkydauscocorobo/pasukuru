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
import { Item } from './item.entity';

@Entity('item_statuses')
export class ItemStatus {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'item_id', comment: 'Item ID' })
  itemId: number;

  @Column({ length: 255, comment: 'Status Name' })
  name: string;

  @Column({
    name: 'member_id',
    nullable: true,
    comment: 'Member ID',
  })
  memberId: number;

  @Column({ name: 'sort_no', type: 'int', default: 0, comment: 'Sort Number' })
  sortNo: number;

  @Column({
    name: 'is_enabled',
    type: 'boolean',
    default: true,
    comment: 'Enabled Flag',
  })
  isEnabled: boolean;

  @Column({
    name: 'is_complete',
    type: 'boolean',
    default: false,
    comment: 'Completed Flag',
  })
  isComplete: boolean;

  @CreateDateColumn({ name: 'created_at', comment: 'Created At' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', comment: 'Updated At' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: 'Deleted At' })
  deletedAt: Date;

  // Relationships
  @ManyToOne(() => Admin, (admin) => admin.itemStatuses)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.itemStatus)
  orderItems: OrderItem[];

  @ManyToOne(() => Item, (item) => item.itemStatuses)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
