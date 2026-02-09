import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserMailService } from './user-mail.service';
import { UserMailController } from './user-mail.controller';
import { UserMail } from './entities/user-mail.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserMail])],
  controllers: [UserMailController],
  providers: [UserMailService],
  exports: [UserMailService],
})
export class UserMailModule {}
