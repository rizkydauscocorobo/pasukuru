import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  JoinColumn,
} from 'typeorm';
import { Admin } from '../../../auth/entities/admin.entity';
import { ItemVariation } from './item-variation.entity';
import { File } from '../../file/entities/file.entity';

@Entity('item_variation_images')
export class ItemVariationImage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({
    name: 'sort_no',
    default: 0,
    comment: 'Sort No',
  })
  sortNo: number;

  @Column({ name: 'item_variation_id', comment: 'Item Variation ID' })
  itemVariationId: number;

  @Column({ name: 'file_id', comment: 'File ID' })
  fileId: number;

  @Column({
    type: 'boolean',
    default: true,
    comment: 'Enabled Flag / Logical Deletion is separate',
  })
  is_enabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemVariationImages)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(
    () => ItemVariation,
    (itemVariation) => itemVariation.itemVariationImages,
  )
  @JoinColumn({ name: 'item_variation_id' })
  itemVariation: ItemVariation;

  @ManyToOne(() => File, (file) => file.itemVariationImages)
  @JoinColumn({ name: 'file_id' })
  file: File;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
