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
  OneToOne,
} from 'typeorm';
import { Admin } from '../../../auth/entities/admin.entity';
import { Order } from '../../../order/entities/order.entity';
import { User } from 'src/app/auth/entities/user.entity';
import { PageVisibilityType } from '../enums/page-visibility-type.enum';
import { PageVersion } from './page-version.entity';

@Entity('pages')
export class Page {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ name: 'page_name', comment: 'Page title' })
  pageName: string;

  @Column({ nullable: true, comment: 'Page slug/URL' })
  slug: string;

  @Column({
    nullable: true,
    name: 'published_page_version_id',
    comment: 'Use page template ID',
  })
  publishedPageVersionId: number;

  @Column({
    name: 'visibility',
    default: PageVisibilityType.PRIVATE,
    comment: 'Visibility',
  })
  visibility: PageVisibilityType;

  @Column({
    name: 'is_main',
    default: false,
    comment: 'Is main page',
  })
  isMain: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: 'Logical deletion' })
  deletedAt: Date;

  // Relations
  @ManyToOne(() => Admin, (admin) => admin.pages)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin;

  @OneToMany(() => Order, (order) => order.page)
  orders: Order[];

  @OneToMany(() => User, (user) => user.page)
  users: User[];

  @OneToOne(() => PageVersion)
  @JoinColumn({ name: 'published_page_version_id' })
  publishedPageVersion: PageVersion;

  @OneToMany(() => PageVersion, (pageVersion) => pageVersion.page)
  pageVersions: PageVersion[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
