import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Member } from '../../member/entities/member.entity';
import { Agent } from '../../agent/entities/agent.entity';
import { ItemVariationImage } from '../../item/entities/item-variation-image.entity';

@Entity('files')
export class File {
  @PrimaryGeneratedColumn({})
  id: number;

  @Column({ name: 'admin_id' })
  adminId: number;

  @Column({ name: 'name' })
  name: string;

  @Column({ name: 'size', type: 'varchar', length: 255 })
  size: string; // KB, MB, GB

  @Column({ name: 'extension', type: 'varchar', length: 10 })
  extension: string;

  @Column({ name: 'path' })
  path: string;

  @Column({ name: 'is_enabled', default: true, comment: 'Active flag' })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: 'Logical deletion' })
  deletedAt: Date;

  @OneToMany(() => Member, (member) => member.avatarImageFile)
  members: Member[];

  @OneToMany(() => Agent, (agent) => agent.avatarImageFile)
  agents: Agent[];

  @OneToMany(
    () => ItemVariationImage,
    (itemVariationImage) => itemVariationImage.file,
  )
  itemVariationImages: ItemVariationImage[];
}
