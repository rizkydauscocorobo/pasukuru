import { Module } from '@nestjs/common';
import { SshExecutorService } from './ssh-executor.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SshExecutorController } from './ssh-executor.controller';

@Module({
  imports: [ConfigModule.forRoot()],
  providers: [
    SshExecutorService,
    {
      provide: 'SSH_USER',
      useFactory: (configService: ConfigService) =>
        configService.get('SSH_USER'),
      inject: [ConfigService],
    },
    {
      provide: 'SSH_IP',
      useFactory: (configService: ConfigService) => configService.get('SSH_IP'),
      inject: [ConfigService],
    },
    {
      provide: 'SSH_PASSWORD',
      useFactory: (configService: ConfigService) =>
        configService.get('SSH_PASSWORD'),
      inject: [ConfigService],
    },
  ],
  exports: [SshExecutorService],
  controllers: [SshExecutorController],
})
export class SshExecutorModule {}
