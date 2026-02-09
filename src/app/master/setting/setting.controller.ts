import { Controller, Get, Put, Req, Body, UseGuards } from '@nestjs/common';
import { SettingService } from './setting.service';
import {
  UpdateSettingDto,
  UpdateUserSettingDto,
} from './dto/update-setting.dto';
import { UserJwtAuthGuard } from 'src/app/auth/guards/user-jwt-auth.guard';
import { CurrentUser } from 'src/app/auth/decorators/current-user.decorator';

@Controller('api/v1/setting')
export class SettingController {
  constructor(private readonly settingService: SettingService) {}

  @Get('')
  async getSetting(@Req() req) {
    const adminId = req.adminId;
    const setting = await this.settingService.getSetting(adminId);
    return setting;
  }

  @Put('')
  async updateSetting(@Req() req, @Body() updateSettingDto: UpdateSettingDto) {
    const adminId = req.adminId;
    const setting = await this.settingService.updateSetting(
      adminId,
      updateSettingDto,
    );
    return setting;
  }

  @Get('user')
  @UseGuards(UserJwtAuthGuard)
  async getUserSetting(@CurrentUser() user: any) {
    const userId = user.id;
    return this.settingService.findUserSetting(userId);
  }

  @Put('user')
  @UseGuards(UserJwtAuthGuard)
  async updateUserSetting(
    @Body() updateUserSettingDto: UpdateUserSettingDto,
    @CurrentUser() user: any,
  ) {
    const userId = user.id;
    return this.settingService.updateUserSetting(userId, updateUserSettingDto);
  }
}
