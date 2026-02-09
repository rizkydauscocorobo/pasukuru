import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Order } from '../entities/order.entity';

export class OrderResponseDto {}

export class OrderListResponseDto {}

export class OrderStatisticsResponseDto {
  @ApiProperty({ description: 'Total number of orders', example: 100 })
  totalOrders: number;

  @ApiProperty({ description: 'Total sales amount', example: 100000 })
  totalSales: number;

  @ApiProperty({ description: 'Total costs amount', example: 80000 })
  totalCosts: number;

  @ApiProperty({ description: 'Total profits amount', example: 20000 })
  totalProfits: number;

  @ApiProperty({ description: 'Average order value', example: 1000 })
  averageOrderValue: number;
}
