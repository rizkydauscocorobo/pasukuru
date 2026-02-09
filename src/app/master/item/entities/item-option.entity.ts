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
import { Item } from './item.entity';
import { ItemOptionValue } from './item-option-value.entity';

@Entity('item_options')
export class ItemOption {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'item_id', comment: 'Item ID' })
  itemId: number;

  @Column({ length: 255, comment: 'Option Name' })
  name: string;

  @Column({
    name: 'sort_no',
    type: 'int',
    nullable: true,
    comment: 'Sort Order',
  })
  sortNo: number;

  @Column({ name: 'is_required', type: 'boolean', comment: 'Required Flag' })
  isRequired: boolean;

  @Column({
    name: 'is_enabled',
    type: 'boolean',
    default: true,
    comment: 'Enabled Flag / Logical Deletion is separate',
  })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemOptions)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Item, (item) => item.itemOptions)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  @OneToMany(
    () => ItemOptionValue,
    (itemOptionValue) => itemOptionValue.itemOption,
  )
  itemOptionValues: ItemOptionValue[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
