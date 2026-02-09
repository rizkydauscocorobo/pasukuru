import { forwardRef, Module } from '@nestjs/common';
import { StripeService } from './stripe.service';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderPayment } from 'src/app/order/entities/order-payment.entity';
import { StripeWebhookController } from './stripe-webhook.controller';
import { OrderModule } from 'src/app/order/order.module';
import { EmailModule } from 'src/email/email.module';

@Module({
  providers: [
    StripeService,
    {
      provide: 'STRIPE_SECRET_KEY',
      useFactory: (configService: ConfigService) =>
        configService.get('STRIPE_SECRET_KEY'),
      inject: [ConfigService],
    },
  ],
  imports: [
    TypeOrmModule.forFeature([OrderPayment]),
    forwardRef(() => OrderModule),
    EmailModule,
  ],
  exports: [StripeService],
  controllers: [StripeWebhookController],
})
export class StripeModule {}
