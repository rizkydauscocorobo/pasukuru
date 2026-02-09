import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import typeorm from './config/database/database.service';
import { DatabaseModule } from './config/database/database.module';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstant } from './config/constant/jwt';
import { AuthModule } from './app/auth/auth.module';
import { EmailModule } from './email/email.module';
import { MasterModule } from './app/master/master.module';
import { StripeModule } from './config/stripe/stripe.module';
import { OrderModule } from './app/order/order.module';
import { ScheduleModule } from '@nestjs/schedule';
import { CronModule } from './config/cron/cron.module';
import { PdfModule } from './config/pdf/pdf.module';
import { SshExecutorModule } from './config/ssh-executor/ssh-executor.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `.env.${process.env.NODE_ENV}`,
      isGlobal: true,
      load: [typeorm],
    }),
    JwtModule.register({
      global: true,
      secret: jwtConstant.secret,
      signOptions: { expiresIn: '24h' },
    }),
    DatabaseModule,
    AuthModule,
    EmailModule,
    MasterModule,
    StripeModule,
    OrderModule,
    ScheduleModule.forRoot(),
    CronModule,
    PdfModule,
    SshExecutorModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
