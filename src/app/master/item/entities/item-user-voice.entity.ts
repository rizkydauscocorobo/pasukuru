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

@Entity('item_user_voices')
export class ItemUserVoice {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'item_id', comment: 'Item ID' })
  itemId: number;

  @Column({
    length: 255,
    nullable: true,
    comment: 'Display Name (nickname, etc.)',
  })
  title: string;

  @Column({
    length: 255,
    nullable: true,
    comment: 'Body (impressions, reviews)',
  })
  message: string;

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

  @DeleteDateColumn({
    name: 'deleted_at',
    comment: 'Logical Deletion Date/Time',
  })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemUserVoices)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => Item, (item) => item.itemUserVoices)
  @JoinColumn({ name: 'item_id' })
  item: Item;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
