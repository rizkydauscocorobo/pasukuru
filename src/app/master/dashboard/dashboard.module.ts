import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { OrderModule } from 'src/app/order/order.module';
import { UserModule } from '../user/user.module';
import { AuthModule } from 'src/app/auth/auth.module';
import { DomainModule } from '../domain/domain.module';
import { AgentModule } from '../agent/agent.module';
import { MemberModule } from '../member/member.module';
import { ItemModule } from '../item/item.module';

@Module({
  imports: [
    OrderModule,
    UserModule,
    AuthModule,
    DomainModule,
    AgentModule,
    MemberModule,
    ItemModule,
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
