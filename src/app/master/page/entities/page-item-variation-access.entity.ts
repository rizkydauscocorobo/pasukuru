import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Admin } from '../../../auth/entities/admin.entity';
import { Page } from './page.entity';
import { ItemVariation } from '../../item/entities/item-variation.entity';

@Entity('page_item_variation_accesses')
export class PageItemVariationAccess {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({
    name: 'admin_id',
    comment: 'Admin ID',
  })
  adminId: number;

  @Column({
    name: 'page_id',
    comment: 'Page ID',
  })
  pageId: number;

  @Column({
    name: 'item_variation_id',
    comment: 'Item variation ID',
  })
  itemVariationId: number;

  @Column({ name: 'access_date', type: 'date', comment: 'Access date' })
  accessDate: Date;

  @Column({ name: 'access_count', type: 'int', comment: 'Access count' })
  accessCount: number;

  @Column({
    name: 'is_enabled',
    type: 'tinyint',
    width: 1,
    default: true,
    comment: 'Enabled flag / logical deletion is separate',
  })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at', nullable: true })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  updatedAt: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    nullable: true,
    comment: 'Logical deletion timestamp',
  })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Page)
  @JoinColumn({ name: 'page_id' })
  page: Page;

  @ManyToOne(() => ItemVariation)
  @JoinColumn({ name: 'item_variation_id' })
  itemVariation: ItemVariation;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
