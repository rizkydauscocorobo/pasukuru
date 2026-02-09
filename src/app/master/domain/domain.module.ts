import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Domain } from './entities/domain.entity';
import { DomainService } from './domain.service';
import { DomainController } from './domain.controller';
import { DomainAdminMiddleware } from './middleware/domain-admin.middleware';
import { AwsClientModule } from 'src/config/aws-client/aws-client.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SshExecutorModule } from 'src/config/ssh-executor/ssh-executor.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Domain]),
    AwsClientModule,
    ConfigModule.forRoot(),
    SshExecutorModule,
  ],
  controllers: [DomainController],
  providers: [
    DomainService,
    DomainAdminMiddleware,
    {
      provide: 'MASTER_DOMAIN',
      useFactory: async (configService: ConfigService) => {
        return await configService.get<string>('MASTER_DOMAIN');
      },
      inject: [ConfigService],
    },
  ],
  exports: [DomainService, DomainAdminMiddleware],
})
export class DomainModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(DomainAdminMiddleware).forRoutes('*'); // Apply to all routes
  }
}
