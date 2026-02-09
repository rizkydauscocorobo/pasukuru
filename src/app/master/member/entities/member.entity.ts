import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { Admin } from '../../../auth/entities/admin.entity';
import { Order } from '../../../order/entities/order.entity';
import { MemberTypeStatus } from '../enums/member.enum';
import { File } from '../../file/entities/file.entity';
import { Agent } from '../../agent/entities/agent.entity';

@Entity('members')
export class Member {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'status_type_id' })
  statusTypeId: MemberTypeStatus;

  @Column({ nullable: true, comment: 'Email address' })
  email: string;

  @Column({ comment: 'Password member' })
  password: string;

  @Column({
    nullable: true,
    comment: 'Avatar Image',
    name: 'avatar_image_file_id',
  })
  avatarImageFileId: number;

  @Column({
    name: 'is_mail_notify_enabled',
    default: false,
  })
  isMailNotifyEnabled: boolean;

  @Column({
    nullable: true,
  })
  memo: string;

  @Column({
    name: 'is_enabled',
    default: true,
    comment: 'Active flag / logical deletion is separate',
  })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: 'Logical deletion' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.members)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => Order, (order) => order.member)
  orders: Order[];

  @ManyToOne(() => File, (file) => file.members)
  @JoinColumn({ name: 'avatar_image_file_id' })
  avatarImageFile: File;

  @OneToMany(() => Agent, (agent) => agent.member)
  agents: Agent[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
