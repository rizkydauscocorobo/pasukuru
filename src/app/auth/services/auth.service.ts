import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

import { User } from '../entities/user.entity';
import { Admin } from '../entities/admin.entity';
import { MasterAdmin } from '../entities/master-admin.entity';
import { Domain } from '../../master/domain/entities/domain.entity';
import { LoginDto } from '../dto/login.dto';
import { UserLoginDto } from '../dto/user-login.dto';
import { JwtPayload } from '../interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Admin)
    private adminRepository: Repository<Admin>,
    @InjectRepository(MasterAdmin)
    private masterAdminRepository: Repository<MasterAdmin>,
    @InjectRepository(Domain)
    private domainRepository: Repository<Domain>,
    private jwtService: JwtService,
  ) {}

  async adminLogin(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Check if admin exists
    const admin = await this.adminRepository.findOne({
      where: { email },
    });

    if (!admin) {
      throw new UnauthorizedException('Email address does not exist');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Password is incorrect');
    }

    // Generate JWT token
    const payload: JwtPayload = {
      sub: admin.id,
      email: admin.email,
      type: 'admin',
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      access_token: accessToken,
      user: {
        id: admin.id,
        email: admin.email,
        type: 'admin',
      },
    };
  }

  async masterAdminLogin(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Check if master admin exists
    const masterAdmin = await this.masterAdminRepository.findOne({
      where: { email },
    });

    if (!masterAdmin) {
      throw new UnauthorizedException('Email address does not exist');
    }

    // Check if master admin is enabled
    if (!masterAdmin.isEnabled) {
      throw new UnauthorizedException('Account is disabled');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(
      password,
      masterAdmin.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Password is incorrect');
    }

    // Generate JWT token
    const payload: JwtPayload = {
      sub: masterAdmin.id,
      email: masterAdmin.email,
      type: 'master_admin',
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      access_token: accessToken,
      user: {
        id: masterAdmin.id,
        email: masterAdmin.email,
        type: 'master_admin',
      },
    };
  }

  async userLogin(userLoginDto: UserLoginDto, redirectUrl?: string) {
    const { email, password } = userLoginDto;

    // Find user without admin scope (equivalent to withoutGlobalScopes())
    const user = await this.userRepository
      .createQueryBuilder('user')
      .where('user.email = :email', { email })
      .getOne();

    if (!user) {
      throw new UnauthorizedException('Email or password is incorrect');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Email or password is incorrect');
    }

    // Generate JWT token
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      type: 'user',
      adminId: user.adminId,
    };

    const accessToken = this.jwtService.sign(payload);

    // Generate 5-minute token for redirect (equivalent to Laravel's token attribute)
    const redirectToken = this.generateRedirectToken(user.id);

    const response = {
      access_token: accessToken,
      user: {
        id: user.id,
        email: user.email,
        type: 'user',
        adminId: user.adminId,
      },
    };

    if (redirectUrl) {
      const separator = redirectUrl.includes('?') ? '&' : '?';
      const redirectUrlWithToken = `${redirectUrl}${separator}token=${redirectToken}`;
      return {
        ...response,
        redirect_url: redirectUrlWithToken,
      };
    }

    return response;
  }

  async userLogout(user: any, redirectUrl?: string) {
    if (redirectUrl) {
      // Generate logout token for redirect
      const logoutToken = this.generateLogoutToken();
      const separator = redirectUrl.includes('?') ? '&' : '?';
      const redirectUrlWithToken = `${redirectUrl}${separator}token=${logoutToken}`;

      return {
        message: 'Logged out successfully',
        redirect_url: redirectUrlWithToken,
      };
    }

    return { message: 'Logged out successfully' };
  }

  async logout(user: any) {
    return { message: 'Logged out successfully' };
  }

  async adminLogout(): Promise<{ message: string }> {
    return { message: 'Logged out successfully' };
  }

  async masterAdminLogout(): Promise<{ message: string }> {
    return { message: 'Logged out successfully' };
  }

  async validateUser(payload: JwtPayload): Promise<any> {
    let user;

    switch (payload.type) {
      case 'admin':
        user = await this.adminRepository.findOne({
          where: { id: payload.sub, email: payload.email },
        });
        break;
      case 'master_admin':
        user = await this.masterAdminRepository.findOne({
          where: { id: payload.sub, email: payload.email },
        });
        break;
      case 'user':
        user = await this.userRepository.findOne({
          where: { id: payload.sub, email: payload.email },
        });
        break;
      default:
        return null;
    }

    if (!user || !user.isEnabled) {
      return null;
    }

    return user;
  }

  async getAdminIdByRoute(domain: string): Promise<number> {
    const domainRecord = await this.domainRepository.findOne({
      where: { domain },
    });

    if (!domainRecord) {
      return 1; // Default admin ID
    }

    return domainRecord.adminId;
  }

  private generateRedirectToken(userId: number): string {
    const data = {
      user_id: userId,
      expires_at: Math.floor(Date.now() / 1000) + 300, // 5 minutes from now
    };

    // Simple encryption (in production, use proper encryption)
    return Buffer.from(JSON.stringify(data)).toString('base64');
  }

  private generateLogoutToken(): string {
    // Simple logout token
    return Buffer.from('logout').toString('base64');
  }

  async generateJwtToken(
    user: any,
    type: 'admin' | 'master_admin' | 'user',
  ): Promise<string> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      type,
      adminId: type === 'user' ? user.adminId : undefined,
    };

    return this.jwtService.sign(payload);
  }
}
