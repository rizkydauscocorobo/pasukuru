import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Page } from './page.entity';
import { PageComponent } from './page-component.entity';

@Entity('page_versions')
export class PageVersion {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({
    name: 'page_id',
    comment: 'Page ID',
  })
  pageId: number;

  @Column({
    name: 'is_in_used',
    default: false,
    comment: 'In used flag',
  })
  isInUsed: boolean;

  @Column({
    name: 'stripe_secret_key',
    nullable: true,
    comment: 'Stripe secret key',
  })
  stripeSecretKey: string;

  @CreateDateColumn({ name: 'created_at', nullable: true })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt: Date;

  @ManyToOne(() => Page)
  @JoinColumn({ name: 'page_id' })
  page: Page;

  @OneToMany(() => PageComponent, (pageComponent) => pageComponent.version)
  pageComponents: PageComponent[];
}
