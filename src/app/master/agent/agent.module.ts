import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgentService } from './agent.service';
import { AgentController } from './agent.controller';
import { Agent } from './entities/agent.entity';
import { EmailModule } from 'src/email/email.module';
import { DomainService } from '../domain/domain.service';
import { AuthModule } from 'src/app/auth/auth.module';
import { DomainModule } from '../domain/domain.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Agent]),
    EmailModule,
    DomainModule,
    AuthModule,
  ],
  controllers: [AgentController],
  providers: [AgentService],
  exports: [AgentService],
})
export class AgentModule {}
