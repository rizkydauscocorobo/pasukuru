import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemLabelService } from './item-label.service';
import { ItemLabelController } from './item-label.controller';
import { ItemLabel } from './entities/item-label.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ItemLabel])],
  controllers: [ItemLabelController],
  providers: [ItemLabelService],
  exports: [ItemLabelService],
})
export class ItemLabelModule {}
