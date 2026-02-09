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
import { ItemCategory } from '../../item/entities/item-category.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ comment: 'Category name' })
  name: string;

  @Column({ name: 'sort_no', comment: 'Sort order' })
  sortNo: number;

  @Column({ name: 'is_enabled', default: true, comment: 'Active flag' })
  isEnabled: boolean;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: 'Logical deletion' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.categories)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => ItemCategory, (itemCategory) => itemCategory.category)
  itemCategories: ItemCategory[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
