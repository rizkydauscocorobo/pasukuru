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
import { ItemItemLabel } from '../../item/entities/item-item-label.entity';

@Entity('item_labels')
export class ItemLabel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ length: 255, comment: 'Label name' })
  name: string;

  @Column({ length: 255, comment: 'Label description' })
  color: string;

  @Column({ length: 7, nullable: true, comment: 'Background color' })
  background_color: string;

  @Column({
    name: 'is_enabled',
    type: 'boolean',
    default: true,
    comment: 'Enabled flag',
  })
  isEnabled: boolean;

  @CreateDateColumn({
    name: 'created_at',
    comment: 'Created at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', comment: 'Updated at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: 'Deleted at' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemLabels)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => ItemItemLabel, (itemItemLabel) => itemItemLabel.itemLabel)
  itemItemLabels: ItemItemLabel[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
