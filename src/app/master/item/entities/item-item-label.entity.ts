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
import { Item } from './item.entity';
import { ItemLabel } from '../../item-label/entities/item-label.entity';

@Entity('item_item_labels')
export class ItemItemLabel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: '管理者ID' })
  adminId: number;

  @Column({ name: 'item_id', comment: '商品ID' })
  itemId: number;

  @Column({ name: 'item_label_id', comment: '商品ラベルID' })
  itemLabelId: number;

  @Column({
    type: 'boolean',
    default: true,
    comment: '有効フラグ',
  })
  is_enabled: boolean;

  @CreateDateColumn({ name: 'created_at', comment: '作成日時' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', comment: '更新日時' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: '削除日時' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemItemLabels)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Item, (item) => item.itemItemLabels)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  @ManyToOne(() => ItemLabel, (itemLabel) => itemLabel.itemItemLabels)
  @JoinColumn({ name: 'item_label_id' })
  itemLabel: ItemLabel;
}
