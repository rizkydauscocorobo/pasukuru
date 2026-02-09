import { Module } from '@nestjs/common';
import { AgentProfitController } from './agent-profit.controller';
import { AgentProfitService } from './agent-profit.service';
import { OrderProfit } from 'src/app/order/entities/order-profit.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PdfModule } from 'src/config/pdf/pdf.module';
import { AgentModule } from '../agent/agent.module';
import { AgentProfit } from './entities/agent-profit.entity';
import { EmailModule } from 'src/email/email.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrderProfit, AgentProfit]),
    PdfModule,
    AgentModule,
    EmailModule,
  ],
  controllers: [AgentProfitController],
  providers: [AgentProfitService],
})
export class AgentProfitModule {}
