import { Module } from '@nestjs/common';
import { AwsRoute53DomainsService } from './services/aws-route-53-domains.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AwsRoute53Service } from './services/aws-route-53.service';
import { AwsSesService } from './services/aws-ses.service';

@Module({
  imports: [ConfigModule.forRoot()],
  providers: [
    AwsRoute53DomainsService,
    {
      provide: 'AWS_ACCESS_KEY_ID',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_ACCESS_KEY_ID'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_SECRET_ACCESS_KEY',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_SECRET_ACCESS_KEY'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_REGION',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_REGION'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_FIRST_NAME',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_FIRST_NAME'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_LAST_NAME',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_LAST_NAME'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_TYPE',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_TYPE'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_EMAIL',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_EMAIL'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_ORG_NAME',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_ORG_NAME'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_ADDRESS',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_ADDRESS'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_CITY',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_CITY'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_STATE',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_STATE'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_COUNTRY',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_COUNTRY'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_ZIP',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_ZIP'),
      inject: [ConfigService],
    },
    {
      provide: 'AWS_DOMAIN_CONTACT_PHONE',
      useFactory: (configService: ConfigService) =>
        configService.get('AWS_DOMAIN_CONTACT_PHONE'),
      inject: [ConfigService],
    },
    {
      provide: 'SERVER_IP_ADDRESS',
      useFactory: (configService: ConfigService) =>
        configService.get('SERVER_IP_ADDRESS'),
      inject: [ConfigService],
    },
    AwsRoute53Service,
    AwsSesService,
  ],
  exports: [AwsRoute53DomainsService, AwsRoute53Service, AwsSesService],
})
export class AwsClientModule {}
