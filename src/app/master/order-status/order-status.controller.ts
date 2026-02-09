import { Controller, Get, Param } from '@nestjs/common';
import { OrderStatusType } from './interfaces/order-status-interface';
import { OrderStatusTypeEnum } from './enums/order-status-enum';

@Controller('api/v1/order-status')
export class OrderStatusController {
  @Get()
  async findAll(): Promise<OrderStatusType[]> {
    return Object.values(OrderStatusTypeEnum)
      .filter((value) => typeof value === 'number')
      .map((id) => ({
        id: id as number,
        label: this.getLabel(id as OrderStatusTypeEnum),
      }));
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<OrderStatusType> {
    const statusType = Object.values(OrderStatusTypeEnum).find(
      (value) => value === id,
    );

    if (!statusType) {
      throw new Error('Order status type not found');
    }

    return {
      id: id,
      label: this.getLabel(id as OrderStatusTypeEnum),
    };
  }

  private getLabel(type: OrderStatusTypeEnum): string {
    switch (type) {
      case OrderStatusTypeEnum.PENDING:
        return '注文未確定';
      case OrderStatusTypeEnum.CONFIRMED:
        return '注文確定';
      case OrderStatusTypeEnum.PAID:
        return '支払い済み';
      case OrderStatusTypeEnum.SHIPPED:
        return '発送済み';
      case OrderStatusTypeEnum.COMPLETED:
        return '完了';
      default:
        return 'Unknown';
    }
  }
}
