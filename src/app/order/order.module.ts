import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { OrderSale } from './entities/order-sale.entity';
import { OrderCost } from './entities/order-cost.entity';
import { OrderProfit } from './entities/order-profit.entity';
import { OrderPayment } from './entities/order-payment.entity';
import { OrderLog } from './entities/order-log.entity';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { AuthModule } from '../auth/auth.module';
import { PageModule } from '../master/page/page.module';
import { AgentModule } from '../master/agent/agent.module';
import { ItemModule } from '../master/item/item.module';
import { StripeModule } from '../../config/stripe/stripe.module';
import { EmailModule } from 'src/email/email.module';
import { UserModule } from '../master/user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Order,
      OrderItem,
      OrderSale,
      OrderCost,
      OrderProfit,
      OrderPayment,
      OrderLog,
    ]),
    AuthModule,
    PageModule,
    AgentModule,
    ItemModule,
    EmailModule,
    UserModule,
    forwardRef(() => StripeModule),
  ],
  controllers: [OrderController],
  providers: [OrderService],
  exports: [TypeOrmModule, OrderService],
})
export class OrderModule {}
