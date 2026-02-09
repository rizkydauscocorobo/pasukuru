import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RegisterController } from './register.controller';
import { RegisterService } from './services/register.service';
import { AdminService } from './services/admin.service';
import { AdminController } from './controllers/admin.controller';

// Entities
import { User } from './entities/user.entity';
import { Admin } from './entities/admin.entity';
import { MasterAdmin } from './entities/master-admin.entity';
import { Member } from '../master/member/entities/member.entity';

// Strategies
import { JwtStrategy } from './strategies/jwt.strategy';
import { AdminJwtStrategy } from './strategies/admin-jwt.strategy';
import { MasterAdminJwtStrategy } from './strategies/master-admin-jwt.strategy';
import { UserJwtStrategy } from './strategies/user-jwt.strategy';
import { MemberJwtStrategy } from './strategies/member-jwt.strategy';

// Guards
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { AdminJwtAuthGuard } from './guards/admin-jwt-auth.guard';
import { MasterAdminJwtAuthGuard } from './guards/master-admin-jwt-auth.guard';
import { UserJwtAuthGuard } from './guards/user-jwt-auth.guard';
import { EmailModule } from 'src/email/email.module';
import { DomainModule } from '../master/domain/domain.module';
import { AwsClientModule } from 'src/config/aws-client/aws-client.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Admin, MasterAdmin, Member]),
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '24h' },
      }),
      inject: [ConfigService],
    }),
    EmailModule,
    DomainModule,
    AwsClientModule,
  ],
  controllers: [AuthController, RegisterController, AdminController],
  providers: [
    AuthService,
    RegisterService,
    AdminService,
    JwtStrategy,
    AdminJwtStrategy,
    MasterAdminJwtStrategy,
    UserJwtStrategy,
    JwtAuthGuard,
    AdminJwtAuthGuard,
    MasterAdminJwtAuthGuard,
    UserJwtAuthGuard,
    MemberJwtStrategy,
  ],
  exports: [AuthService, AdminService, JwtModule],
})
export class AuthModule {}
