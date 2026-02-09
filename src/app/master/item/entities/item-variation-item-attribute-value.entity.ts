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
import { ItemAttributeValue } from './item-attribute-value.entity';

@Entity('item_variation_item_attribute_values')
export class ItemVariationItemAttributeValue {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: '管理者ID' })
  adminId: number;

  @Column({ name: 'item_variation_id', comment: '商品バリエーションID' })
  itemVariationId: number;

  @Column({ name: 'item_attribute_value_id', comment: '商品属性値ID' })
  itemAttributeValueId: number;

  @CreateDateColumn({ name: 'created_at', comment: '作成日時' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', comment: '更新日時' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: '削除日時' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemVariationItemAttributeValues)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(
    () => ItemVariation,
    (itemVariation) => itemVariation.itemVariationItemAttributeValues,
  )
  @JoinColumn({ name: 'item_variation_id' })
  itemVariation: ItemVariation;

  @ManyToOne(
    () => ItemAttributeValue,
    (itemAttributeValue) => itemAttributeValue.itemVariationItemAttributeValues,
  )
  @JoinColumn({ name: 'item_attribute_value_id' })
  itemAttributeValue: ItemAttributeValue;
}
