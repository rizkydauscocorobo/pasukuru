import { Module } from '@nestjs/common';
import { CronService } from './cron.service';
import { OrderModule } from 'src/app/order/order.module';
import { StripeModule } from 'src/config/stripe/stripe.module';
import { ItemModule } from 'src/app/master/item/item.module';
import { EmailModule } from 'src/email/email.module';

@Module({
  imports: [OrderModule, StripeModule, ItemModule, EmailModule],
  providers: [CronService],
  exports: [CronService],
})
export class CronModule {}
