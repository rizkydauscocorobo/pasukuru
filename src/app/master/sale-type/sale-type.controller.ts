import { Controller, Get, Param } from '@nestjs/common';
import { SaleType } from './interfaces/sale-type-interface';
import { SaleTypeEnum } from './enums/sale-type-enum';

@Controller('api/v1/sale-type')
export class SaleTypeController {
  @Get()
  async findAll(): Promise<SaleType[]> {
    return Object.values(SaleTypeEnum)
      .filter((value) => typeof value === 'number')
      .map((id) => ({
        id: id as number,
        label: this.getLabel(id as SaleTypeEnum),
      }));
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<SaleType> {
    const saleType = Object.values(SaleTypeEnum).find((value) => value === id);

    if (!saleType) {
      throw new Error('Sale type not found');
    }

    return {
      id: id,
      label: this.getLabel(id as SaleTypeEnum),
    };
  }

  private getLabel(type: SaleTypeEnum): string {
    switch (type) {
      case SaleTypeEnum.ITEM_SALE:
        return '商品売上';
      case SaleTypeEnum.ITEM_INITIAL_SALE:
        return '商品初期費用';
      case SaleTypeEnum.ITEM_OPTION:
        return '商品オプション';
      case SaleTypeEnum.SHIPPING_FEE:
        return '送料';
      case SaleTypeEnum.FEE:
        return '手数料';
      case SaleTypeEnum.OTHER:
        return 'その他';
      default:
        return 'Unknown';
    }
  }
}
