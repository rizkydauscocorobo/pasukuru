import { Module } from '@nestjs/common';
import { PrefectureTypeController } from './prefecture-type.controller';

@Module({
  controllers: [PrefectureTypeController],
})
export class PrefectureTypeModule {}
