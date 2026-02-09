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
import { ItemAttributeValue } from './item-attribute-value.entity';
import { Attribute } from '../../attribute/entities/attribute.entity';

@Entity('item_attributes')
export class ItemAttribute {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: '管理者ID' })
  adminId: number;

  @Column({ name: 'item_id', comment: '商品ID' })
  itemId: number;

  @Column({ length: 255, comment: '属性名' })
  name: string;

  @Column({ type: 'boolean', default: true, comment: '有効フラグ' })
  is_enabled: boolean;

  @CreateDateColumn({ name: 'created_at', comment: '作成日時' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', comment: '更新日時' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: '削除日時' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemAttributes)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Item, (item) => item.itemAttributes)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  @Column({ name: 'attribute_id', nullable: true, comment: '属性ID (マスタ)' })
  attributeId: number;

  @ManyToOne(() => Attribute, (attribute) => attribute.itemAttributes)
  @JoinColumn({ name: 'attribute_id' })
  attribute: Attribute;

  @OneToMany(
    () => ItemAttributeValue,
    (itemAttributeValue) => itemAttributeValue.itemAttribute,
  )
  itemAttributeValues: ItemAttributeValue[];
}
