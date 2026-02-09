import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EmailService } from './email.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { emailConfig } from '../config/constant/email';
import { FileModule } from 'src/app/master/file/file.module';

@Module({
  imports: [ConfigModule, MailerModule.forRoot(emailConfig), FileModule],
  providers: [EmailService],
  exports: [EmailService],
})
export class EmailModule {}
