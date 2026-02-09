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

@Entity('item_variation_profits')
export class ItemVariationProfit {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'item_variation_id', comment: 'Item Variation ID' })
  itemVariationId: number;

  @Column({
    type: 'int',
    comment: 'Reward Target Level (0=Retailer / 1=Superior Store / 2 int)',
  })
  profit_target_level: number;

  @Column({
    type: 'int',
    nullable: true,
    comment: 'Rate (%)',
  })
  profit_rate: number;

  @Column({
    type: 'int',
    nullable: true,
    comment: 'Fixed Reward Amount',
  })
  profit_fixed: number;

  @Column({
    type: 'boolean',
    default: true,
    comment: 'Enabled Flag',
  })
  is_enabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.itemVariationProfits)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(
    () => ItemVariation,
    (itemVariation) => itemVariation.itemVariationProfits,
  )
  @JoinColumn({ name: 'item_variation_id' })
  itemVariation: ItemVariation;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
