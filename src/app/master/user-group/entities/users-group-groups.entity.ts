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
import { UserGroup } from './user-group.entity';
import { User } from '../../../auth/entities/user.entity';

@Entity('group_user_users')
export class UsersGroupGroups {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'group_user_id', comment: 'Group user ID' })
  groupUserId: number;

  @Column({ name: 'user_id', comment: 'User ID' })
  userId: number;

  @Column({
    name: 'is_enabled',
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
  @ManyToOne(() => Admin, (admin) => admin.users)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @ManyToOne(() => UserGroup, (group) => group.users)
  @JoinColumn({ name: 'group_user_id' })
  group: UserGroup;

  @ManyToOne(() => User, (user) => user.groups)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
