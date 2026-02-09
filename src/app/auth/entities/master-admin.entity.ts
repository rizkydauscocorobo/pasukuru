import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

@Entity('master_admins')
export class MasterAdmin {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ unique: true, comment: 'Email address for login' })
  email: string;

  @Column({ comment: 'Password (hashed)' })
  password: string;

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

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
