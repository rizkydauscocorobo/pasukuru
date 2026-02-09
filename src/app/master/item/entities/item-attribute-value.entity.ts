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
import { ItemAttribute } from './item-attribute.entity';
import { ItemVariationItemAttributeValue } from './item-variation-item-attribute-value.entity';

@Entity('item_attribute_values')
export class ItemAttributeValue {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: '管理者ID' })
  adminId: number;

  @Column({ name: 'item_attribute_id', comment: '商品属性ID' })
  itemAttributeId: number;

  @Column({ length: 255, comment: '属性値' })
  name: string;

  @Column({
    name: 'is_enabled',
    type: 'boolean',
    default: true,
    comment: '有効フラグ',
  })
  isEnabled: boolean;

  @Column({
    name: 'is_display',
    type: 'boolean',
    default: true,
    comment: '表示フラグ',
  })
  isDisplay: boolean;

  @CreateDateColumn({ name: 'created_at', comment: '作成日時' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', comment: '更新日時' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: '削除日時' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemAttributeValues)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(
    () => ItemAttribute,
    (itemAttribute) => itemAttribute.itemAttributeValues,
  )
  @JoinColumn({ name: 'item_attribute_id' })
  itemAttribute: ItemAttribute;

  @OneToMany(
    () => ItemVariationItemAttributeValue,
    (itemVariationItemAttributeValue) =>
      itemVariationItemAttributeValue.itemAttributeValue,
  )
  itemVariationItemAttributeValues: ItemVariationItemAttributeValue[];
}
