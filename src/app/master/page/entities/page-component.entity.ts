import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ComponentName } from '../enums/component-name.enum';
import { PageVersion } from './page-version.entity';

@Entity('page_components')
export class PageComponent {
  @PrimaryGeneratedColumn({ comment: 'ID' })
  id: number;

  @Column({
    name: 'version_id',
    comment: 'Version ID',
  })
  versionId: number;

  @Column({
    name: 'component_name',
    comment: 'Component name',
  })
  componentName: ComponentName;

  @Column({
    name: 'component_type',
    comment: 'Component type',
  })
  componentType: string;

  @Column({
    name: 'component_definition',
    comment: 'Component definition',
    type: 'json',
    nullable: true,
  })
  componentDefinition: any;

  @Column({
    name: 'html_definition',
    comment: 'HTML definition',
    type: 'text',
    nullable: true,
  })
  htmlDefinition: string;

  @CreateDateColumn({ name: 'created_at', nullable: true })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt: Date;

  @ManyToOne(() => PageVersion)
  @JoinColumn({ name: 'version_id' })
  version: PageVersion;
}
