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
import { OrderProfit } from '../../../order/entities/order-profit.entity';
import { File } from '../../file/entities/file.entity';
import { Member } from '../../member/entities/member.entity';
import { ItemVariation } from '../../item/entities/item-variation.entity';
import { AgentProfit } from '../../agent-profit/entities/agent-profit.entity';
import { User } from 'src/app/auth/entities/user.entity';

@Entity('agents')
export class Agent {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ comment: 'Agent UID' })
  uid: string;

  @Column({ name: 'depth_number', comment: 'Agent depth level' })
  depthNumber: number;

  @Column({ comment: 'Agent name' })
  name: string;

  @Column({
    name: 'date_of_birth',
    type: 'date',
    nullable: true,
    comment: 'Date of birth',
  })
  dateOfBirth: Date;

  @Column({ name: 'member_id', nullable: true, comment: 'Member ID' })
  memberId: number;

  @Column({
    name: 'parent_agent_id',
    nullable: true,
    comment: 'Parent agent ID',
  })
  parentAgentId: number;

  @Column({ name: 'address', nullable: true, comment: 'Address' })
  address: string;

  @Column({ name: 'tel', nullable: true, comment: 'Phone number' })
  tel: string;

  @Column({ comment: 'Email address' })
  email: string;

  @Column({ comment: 'Password' })
  password: string;

  @Column({
    name: 'avatar_image_file_id',
    nullable: true,
    comment: 'Avatar image file ID',
  })
  avatarImageFileId: number;

  @Column({ name: 'manager_name', comment: 'Manager name' })
  managerName: string;

  @Column({ name: 'bank_name', comment: 'Bank name' })
  bankName: string;

  @Column({ name: 'bank_branch_name', comment: 'Bank branch name' })
  bankBranchName: string;

  @Column({ name: 'bank_type', comment: 'Bank account type' })
  bankType: string;

  @Column({ name: 'bank_number', comment: 'Bank account number' })
  bankNumber: string;

  @Column({ name: 'bank_user_name', comment: 'Bank account holder name' })
  bankUserName: string;

  @Column({
    name: 'is_bonus_setting_enabled',
    type: 'tinyint',
    width: 1,
    comment: 'Bonus setting enabled flag',
  })
  bonusSettingEnabled: number;

  @Column({ name: 'status_type_id', comment: 'Status type ID' })
  statusTypeId: number;

  @Column({ name: 'gtag', nullable: true, comment: 'gtag' })
  gtag: string;

  @Column({ name: 'memo', type: 'text', nullable: true, comment: 'Memo' })
  memo: string;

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
    comment: 'Logical deletion',
  })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.agents)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => Order, (order) => order.agent)
  orders: Order[];

  @OneToMany(() => OrderProfit, (orderProfit) => orderProfit.agent)
  orderProfits: OrderProfit[];

  @OneToMany(() => AgentProfit, (agentProfit) => agentProfit.agent)
  agentProfits: AgentProfit[];

  @ManyToOne(() => File, (file) => file.agents)
  @JoinColumn({ name: 'avatar_image_file_id' })
  avatarImageFile: File;

  @ManyToOne(() => Agent, (agent) => agent.agents)
  @JoinColumn({ name: 'parent_agent_id' })
  parentAgent: Agent;

  @OneToMany(() => Agent, (agent) => agent.parentAgent)
  agents: Agent[];

  @ManyToOne(() => Member, (member) => member.agents)
  @JoinColumn({ name: 'member_id' })
  member: Member;

  @OneToMany(
    () => ItemVariation,
    (itemVariation) => itemVariation.purchaseAgent,
  )
  itemVariations: ItemVariation[];

  @OneToMany(() => User, (user) => user.agentReferral)
  users: User[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
