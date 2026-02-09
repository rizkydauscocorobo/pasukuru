import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Request,
  Query,
  Redirect,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { UserLoginDto } from './dto/user-login.dto';
import { AdminJwtAuthGuard } from './guards/admin-jwt-auth.guard';
import { MasterAdminJwtAuthGuard } from './guards/master-admin-jwt-auth.guard';
import { UserJwtAuthGuard } from './guards/user-jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';

@Controller('api/v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('admin/login')
  @HttpCode(HttpStatus.OK)
  async adminLogin(@Body() loginDto: LoginDto) {
    return this.authService.adminLogin(loginDto);
  }

  @Post('master-admin/login')
  @HttpCode(HttpStatus.OK)
  async masterAdminLogin(@Body() loginDto: LoginDto) {
    return this.authService.masterAdminLogin(loginDto);
  }

  @Post('user/login')
  @HttpCode(HttpStatus.OK)
  async userLogin(
    @Body() userLoginDto: UserLoginDto,
    @Query('redirect_url') redirectUrl?: string,
  ) {
    return this.authService.userLogin(userLoginDto, redirectUrl);
  }

  @Post('member/login')
  @HttpCode(HttpStatus.OK)
  async memberLogin(@Body() loginDto: LoginDto) {
    return this.authService.memberLogin(loginDto);
  }

  @Post('admin/logout')
  @UseGuards(AdminJwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async adminLogout(@Request() req) {
    return this.authService.logout(req.user);
  }

  @Post('master-admin/logout')
  @UseGuards(MasterAdminJwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async masterAdminLogout(@Request() req) {
    return this.authService.logout(req.user);
  }

  @Post('user/logout')
  @UseGuards(UserJwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async userLogout(
    @Request() req,
    @Query('redirect_url') redirectUrl?: string,
  ) {
    return this.authService.userLogout(req.user, redirectUrl);
  }

  @Get('admin/profile')
  @UseGuards(AdminJwtAuthGuard)
  async getAdminProfile(@CurrentUser() admin: any) {
    console.log(admin);
    const adminData = await this.authService.findOneAdmin(admin.id);
    return {
      id: admin.id,
      email: admin.email,
      company: admin.company,
      isSetupCompleted: adminData.isSetupCompleted,
      setupStatus: adminData.setupStatus,
      shopLogo: adminData.shopLogoFileId,
      type: 'admin',
    };
  }

  @Get('master-admin/profile')
  @UseGuards(MasterAdminJwtAuthGuard)
  async getMasterAdminProfile(@CurrentUser() masterAdmin: any) {
    return {
      id: masterAdmin.id,
      email: masterAdmin.email,
      type: 'master_admin',
    };
  }

  @Get('user/profile')
  @UseGuards(UserJwtAuthGuard)
  async getUserProfile(@CurrentUser() user: any) {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      adminId: user.adminId,
      type: 'user',
    };
  }
}
