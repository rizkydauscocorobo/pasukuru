import { Injectable } from '@nestjs/common';
import { OrderService } from 'src/app/order/order.service';
import { UserService } from '../user/user.service';
import { DomainService } from '../domain/domain.service';
import { AgentService } from '../agent/agent.service';
import { AuthService } from 'src/app/auth/auth.service';

@Injectable()
export class DashboardService {
  constructor(
    private readonly orderService: OrderService,
    private readonly userService: UserService,
    private readonly domainService: DomainService,
    private readonly agentService: AgentService,
    private readonly authService: AuthService,
  ) {}

  async countTotalOrders(adminId: number) {
    return this.orderService.countTotalOrders(adminId);
  }

  async calculateGrossMerchandiseValue(adminId: number) {
    return this.orderService.calculateGrossMerchandiseValue(adminId);
  }

  async countNewUsersToday(adminId: number) {
    return this.userService.countNewUsersToday(adminId);
  }

  async calculateRepeatOrderRate(adminId: number) {
    return this.orderService.calculateRepeatOrderRate(adminId);
  }

  async countTotalAgents(adminId: number) {
    return this.agentService.countTotalAgents(adminId);
  }

  async getLastEventOrderLogs(adminId: number) {
    return this.orderService.getLastEventOrderLogs(adminId);
  }

  async countTotalDomains() {
    return this.domainService.countTotalDomains();
  }

  async countTotalDomainPurchasedViaPassukuru() {
    return this.domainService.countTotalDomainPurchasedViaPassukuru();
  }

  async countTotalSubDomains() {
    return this.domainService.countTotalSubDomains();
  }

  async countTotalAdmins() {
    return this.authService.countTotalAdmins();
  }

  async recentDomainActivities() {
    return this.domainService.recentDomainActivities();
  }
}
