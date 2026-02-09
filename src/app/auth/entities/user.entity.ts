import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Admin } from './admin.entity';
import { Order } from '../../order/entities/order.entity';
import { Page } from '../../master/page/entities/page.entity';
import { UsersGroupGroups } from '../../master/user-group/entities/users-group-groups.entity';
import { Agent } from '../../master/agent/entities/agent.entity';
import { ItemUserSubscribed } from '../../master/item/entities/item-user-subscribed.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({
    name: 'page_id',
    nullable: true,
    comment: 'Purchase source page ID',
  })
  pageId: number;

  @Column({ comment: 'Full name' })
  name: string;

  @Column({ name: 'name_kana', nullable: true, comment: 'Full name in Kana' })
  nameKana: string;

  @Column({ nullable: true, comment: 'Nickname' })
  nickname: string;

  @Column({ name: 'company_name', nullable: true, comment: 'Company name' })
  companyName: string;

  @Column({
    name: 'date_of_birth',
    type: 'date',
    nullable: true,
    comment: 'Date of birth',
  })
  birthDate: Date;

  @Column({ name: 'post_code', nullable: true, comment: 'Postal code' })
  postCode: string;

  @Column({
    name: 'pref_type_id',
    nullable: true,
    comment: 'Prefecture',
  })
  prefectureId: number;

  @Column({ nullable: true, comment: 'Address' })
  address: string;

  @Column({ nullable: true, comment: 'Phone number', name: 'tel' })
  phone: string;

  @Column({ comment: 'Email address' })
  email: string;

  @Column({ comment: 'Password' })
  password: string;

  @Column({
    name: 'agent_referral_id',
    nullable: true,
    comment: 'Agent referral ID',
  })
  agentReferralId: number;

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
  @ManyToOne(() => Admin, (admin) => admin.users)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];

  @ManyToOne(() => Page, (page) => page.users)
  @JoinColumn({ name: 'page_id' })
  page: Page;

  @OneToMany(
    () => UsersGroupGroups,
    (usersGroupGroups) => usersGroupGroups.user,
  )
  groups: UsersGroupGroups[];

  @ManyToOne(() => Agent, (agent) => agent.users)
  @JoinColumn({ name: 'agent_referral_id' })
  agentReferral: Agent;

  @OneToMany(
    () => ItemUserSubscribed,
    (itemUserSubscribed) => itemUserSubscribed.user,
  )
  itemUserSubscribed: ItemUserSubscribed[];

  // Virtual properties (equivalent to Laravel accessors)
  get encryptId(): string {
    // This would be implemented with actual encryption in production
    return Buffer.from(this.id.toString()).toString('base64');
  }

  get token(): string {
    const data = {
      user_id: this.id,
      expires_at: Math.floor(Date.now() / 1000) + 300, // 5 minutes from now
    };
    return Buffer.from(JSON.stringify(data)).toString('base64');
  }
}
