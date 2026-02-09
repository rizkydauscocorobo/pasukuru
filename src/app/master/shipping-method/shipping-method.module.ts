import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShippingMethodService } from './shipping-method.service';
import { ShippingMethodController } from './shipping-method.controller';
import { ShippingMethod } from './entities/shipping-method.entity';
import { ShippingMethodVariation } from './entities/shipping-method-variation.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ShippingMethod, ShippingMethodVariation]),
  ],
  controllers: [ShippingMethodController],
  providers: [ShippingMethodService],
  exports: [ShippingMethodService],
})
export class ShippingMethodModule {}
