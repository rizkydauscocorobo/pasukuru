import { Module } from '@nestjs/common';
import { StripePaymentStatusController } from './stripe-payment-status.controller';

@Module({
  controllers: [StripePaymentStatusController],
})
export class StripePaymentStatusModule {}
