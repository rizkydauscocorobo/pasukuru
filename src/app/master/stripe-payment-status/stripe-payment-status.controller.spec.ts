import { Test, TestingModule } from '@nestjs/testing';
import { StripePaymentStatusController } from './stripe-payment-status.controller';

describe('StripePaymentStatusController', () => {
  let controller: StripePaymentStatusController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StripePaymentStatusController],
    }).compile();

    controller = module.get<StripePaymentStatusController>(
      StripePaymentStatusController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
