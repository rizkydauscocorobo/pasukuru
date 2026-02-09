import { Domain } from '../../domain/entities/domain.entity';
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

@Entity('mail_domains')
export class MailDomainEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'local_part',
  })
  localPart: string;

  @Column()
  password: string;

  @Column({
    name: 'domain_id',
  })
  domainId: number;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
  })
  updatedAt: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
  })
  deletedAt: Date;

  @ManyToOne(() => Domain, (domain) => domain.mailDomains)
  @JoinColumn({ name: 'domain_id' })
  domain: Domain;
}
