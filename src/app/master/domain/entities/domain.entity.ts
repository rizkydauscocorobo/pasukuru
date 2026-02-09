import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { MailDomainEntity } from '../../mail-domains/entities/mail-domain.entity';

@Entity('domains')
export class Domain {
  @PrimaryGeneratedColumn({ comment: 'Primary key' })
  id: number;

  @Column({ name: 'admin_id', comment: 'Admin ID' })
  adminId: number;

  @Column({ comment: 'Domain name' })
  domain: string;

  @Column({
    name: 'parent_domain_id',
    comment: 'Parent domain ID',
    nullable: true,
  })
  parentDomainId: number;

  @Column({
    name: 'operation_id',
    comment: 'Operation ID',
    nullable: true,
  })
  operationId: string;

  @Column({
    name: 'email',
    comment: 'Email',
    nullable: true,
  })
  email: string;

  @Column({
    name: 'dns',
    comment: 'DNS',
    nullable: true,
    type: 'text',
  })
  dns: string;

  @Column({
    name: 'hosted_zone_id',
    comment: 'Hosted zone ID',
    nullable: true,
  })
  hostedZoneId: string;

  @Column({
    name: 'domain_ses_register_status_type_id',
    comment: 'Domain SES register status type ID',
    nullable: true,
  })
  domainSesRegisterStatusTypeId: number;

  @Column({
    name: 'domain_register_status_type_id',
    comment: 'Domain register status type ID',
    nullable: true,
  })
  domainRegisterStatusTypeId: number;

  @Column({
    name: 'is_host_zone_applicable',
    comment: 'Is host zone applicable',
    nullable: true,
  })
  isHostZoneApplicable: boolean;

  @Column({
    name: 'is_ssl_applicable',
    comment: 'Is SSL applicable',
    nullable: true,
  })
  isSslApplicable: boolean;

  @Column({
    name: 'is_server_applicable',
    comment: 'Is server applicable',
    nullable: true,
  })
  isServerApplicable: boolean;

  @Column({
    name: 'is_ses_applicable',
    comment: 'Is SES applicable',
    nullable: true,
  })
  isSesApplicable: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', comment: 'Logical deletion' })
  deletedAt: Date;

  @ManyToOne(() => Domain, (domain) => domain.childDomains)
  @JoinColumn({ name: 'parent_domain_id' })
  parentDomain: Domain;

  @OneToMany(() => Domain, (domain) => domain.parentDomain)
  childDomains: Domain[];

  @OneToMany(() => MailDomainEntity, (mailDomain) => mailDomain.domain)
  mailDomains: MailDomainEntity[];

  // Virtual properties
  get encryptId(): string {
    return Buffer.from(this.id.toString()).toString('base64');
  }
}
