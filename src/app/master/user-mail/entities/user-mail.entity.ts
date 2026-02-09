import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Admin } from '../../../auth/entities/admin.entity';

@Entity('user_mails')
export class UserMail {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({
    name: 'temp_user_id_all',
    length: 255,
    nullable: true,
    comment: 'Store all user IDs as CSV',
  })
  tempUserIdAll: string;

  @Column({ length: 255, comment: 'Title' })
  title: string;

  @Column({ type: 'mediumtext', comment: 'Body' })
  body: string;

  @Column({
    name: 'send_at',
    type: 'datetime',
    nullable: true,
    comment: 'Send date/time',
  })
  sendAt: Date;

  @Column({
    name: 'is_can_send',
    type: 'tinyint',
    width: 1,
    default: false,
    comment: 'Can send flag',
  })
  isCanSend: boolean;

  @Column({
    name: 'is_completed',
    type: 'tinyint',
    width: 1,
    default: false,
    comment: 'Completed send flag',
  })
  isCompleted: boolean;

  @Column({
    name: 'is_enabled',
    type: 'tinyint',
    width: 1,
    default: true,
    comment: 'Enabled flag / logical deletion is separate',
  })
  isEnabled: boolean;

  @CreateDateColumn({ name: 'created_at', nullable: true })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  updatedAt: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    nullable: true,
    comment: 'Logical deletion date/time',
  })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
