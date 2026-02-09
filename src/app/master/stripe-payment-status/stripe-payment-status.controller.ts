import { Controller, Get, Param } from '@nestjs/common';
import { StripePaymentStatusEnum } from './enums/stripe-payment-status-enum';
import { StripePaymentStatus } from './interfaces/stripe-payment-status-interface';

@Controller('api/v1/stripe-payment-status')
export class StripePaymentStatusController {
  @Get()
  async findAll(): Promise<StripePaymentStatus[]> {
    return Object.values(StripePaymentStatusEnum)
      .filter((value) => typeof value === 'number')
      .map((id) => ({
        id: id as number,
        label: this.getLabel(id as StripePaymentStatusEnum),
        enLabel: this.getEnLabel(id as StripePaymentStatusEnum),
      }));
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<StripePaymentStatus> {
    const status = Object.values(StripePaymentStatusEnum).find(
      (value) => value === id,
    );

    if (!status) {
      throw new Error('Stripe payment status not found');
    }

    return {
      id: id,
      label: this.getLabel(id as StripePaymentStatusEnum),
      enLabel: this.getEnLabel(id as StripePaymentStatusEnum),
    };
  }

  private getLabel(status: StripePaymentStatusEnum): string {
    switch (status) {
      case StripePaymentStatusEnum.REQUIRES_PAYMENT_METHOD:
        return '支払い方法未入力';
      case StripePaymentStatusEnum.REQUIRES_CONFIRMATION:
        return '支払い確認待ち';
      case StripePaymentStatusEnum.REQUIRES_ACTION:
        return '追加認証が必要';
      case StripePaymentStatusEnum.PROCESSING:
        return '支払い処理中';
      case StripePaymentStatusEnum.SUCCEEDED:
        return '支払い成功';
      case StripePaymentStatusEnum.CANCELED:
        return 'キャンセル済み';
      default:
        return 'Unknown';
    }
  }

  private getEnLabel(status: StripePaymentStatusEnum): string {
    switch (status) {
      case StripePaymentStatusEnum.REQUIRES_PAYMENT_METHOD:
        return 'requires_payment_method';
      case StripePaymentStatusEnum.REQUIRES_CONFIRMATION:
        return 'requires_confirmation';
      case StripePaymentStatusEnum.REQUIRES_ACTION:
        return 'requires_action';
      case StripePaymentStatusEnum.PROCESSING:
        return 'processing';
      case StripePaymentStatusEnum.SUCCEEDED:
        return 'succeeded';
      case StripePaymentStatusEnum.CANCELED:
        return 'canceled';
      default:
        return 'unknown';
    }
  }
}
