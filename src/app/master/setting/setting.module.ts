import { Module } from '@nestjs/common';
import { SettingController } from './setting.controller';
import { SettingService } from './setting.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Admin } from 'src/app/auth/entities/admin.entity';
import { User } from 'src/app/auth/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Admin, User])],
  controllers: [SettingController],
  providers: [SettingService],
})
export class SettingModule {}
