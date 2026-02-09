import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MailDomainsService } from './mail-domains.service';
import { MailDomainsController } from './mail-domains.controller';
import { MailDomainEntity } from './entities/mail-domain.entity';
import { Domain } from '../domain/entities/domain.entity';
import { SshExecutorModule } from 'src/config/ssh-executor/ssh-executor.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([MailDomainEntity, Domain]),
    SshExecutorModule,
  ],
  providers: [MailDomainsService],
  controllers: [MailDomainsController],
})
export class MailDomainsModule {}
