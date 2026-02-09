import { Module } from '@nestjs/common';
import { SaleTypeController } from './sale-type.controller';

@Module({
  controllers: [SaleTypeController],
})
export class SaleTypeModule {}
