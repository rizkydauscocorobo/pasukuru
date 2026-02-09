import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Admin } from '../../../auth/entities/admin.entity';
import { UsersGroupGroups } from './users-group-groups.entity';

@Entity('group_users')
export class UserGroup {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ comment: 'Group name', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true, comment: 'Overview' })
  about: string;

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

  @OneToMany(
    () => UsersGroupGroups,
    (usersGroupGroups) => usersGroupGroups.group,
  )
  users: UsersGroupGroups[];
}
