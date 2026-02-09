import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { AdminJwtAuthGuard } from 'src/app/auth/guards/admin-jwt-auth.guard';
import { MasterAdminJwtAuthGuard } from 'src/app/auth/guards/master-admin-jwt-auth.guard';

@Controller('api/v1/dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('/total-orders')
  @UseGuards(AdminJwtAuthGuard)
  async getTotalOrders(@Req() req) {
    const adminId = req.adminId;
    const data = await this.dashboardService.countTotalOrders(adminId);
    return {
      success: true,
      data: data,
    };
  }

  @Get('/gross-merchandise-value')
  @UseGuards(AdminJwtAuthGuard)
  async getGrossMerchandiseValue(@Req() req) {
    const adminId = req.adminId;
    const data =
      await this.dashboardService.calculateGrossMerchandiseValue(adminId);
    return {
      success: true,
      data: data,
    };
  }

  @Get('/new-users-today')
  @UseGuards(AdminJwtAuthGuard)
  async getNewUsersToday(@Req() req) {
    const adminId = req.adminId;
    const data = await this.dashboardService.countNewUsersToday(adminId);
    console.log(data);
    return {
      success: true,
      data: data,
    };
  }

  @Get('/repeat-order-rate')
  @UseGuards(AdminJwtAuthGuard)
  async getRepeatOrderRate(@Req() req) {
    const adminId = req.adminId;
    const data = await this.dashboardService.calculateRepeatOrderRate(adminId);
    return {
      success: true,
      data: data,
    };
  }

  @Get('/total-agents')
  @UseGuards(AdminJwtAuthGuard)
  async getTotalAgents(@Req() req) {
    const adminId = req.adminId;
    const data = await this.dashboardService.countTotalAgents(adminId);
    return {
      success: true,
      data: data,
    };
  }

  @Get('/last-event-order-logs')
  @UseGuards(AdminJwtAuthGuard)
  async getLastEventOrderLogs(@Req() req) {
    const adminId = req.adminId;
    const data = await this.dashboardService.getLastEventOrderLogs(adminId);
    return {
      success: true,
      data: data,
    };
  }

  @Get('/total-shops')
  @UseGuards(MasterAdminJwtAuthGuard)
  async getTotalShops(@Req() req) {
    const total = await this.dashboardService.countTotalAdmins();
    return {
      success: true,
      data: total,
    };
  }

  @Get('/total-domains')
  @UseGuards(MasterAdminJwtAuthGuard)
  async getTotalDomains(@Req() req) {
    const total = await this.dashboardService.countTotalDomains();
    return {
      success: true,
      data: total,
    };
  }

  @Get('/total-domain-purchases')
  @UseGuards(MasterAdminJwtAuthGuard)
  async getTotalDomainPurchases(@Req() req) {
    const total =
      await this.dashboardService.countTotalDomainPurchasedViaPassukuru();
    return {
      success: true,
      data: total,
    };
  }

  @Get('/total-subdomains')
  @UseGuards(MasterAdminJwtAuthGuard)
  async getTotalSubDomains(@Req() req) {
    const total = await this.dashboardService.countTotalSubDomains();
    return {
      success: true,
      data: total,
    };
  }

  @Get('/recent-activities')
  @UseGuards(MasterAdminJwtAuthGuard)
  async getRecentActivities(@Req() req) {
    const activities = await this.dashboardService.recentDomainActivities();
    return {
      success: true,
      data: activities,
    };
  }
}
