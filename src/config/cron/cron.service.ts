import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { cronConfig } from '../constant/cron';
import { OrderService } from 'src/app/order/order.service';
import { StripeService } from 'src/config/stripe/stripe.service';
import { MembershipPeriodEnum } from 'src/app/master/item/enums/membership-period-enum';
import { ItemService } from 'src/app/master/item/item.service';
import { EmailService } from 'src/email/email.service';

const cluster = require('cluster');

@Injectable()
export class CronService implements OnModuleInit {
  private readonly logger = new Logger(CronService.name);

  constructor(
    private readonly orderService: OrderService,
    private readonly stripeService: StripeService,
    private readonly itemService: ItemService,
    private readonly emailService: EmailService,
  ) {}

  async onModuleInit() {
    this.logger.log('CronjobService initialized');
  }
  @Cron(cronConfig.recurringPaymentCron.cronPattern, {
    timeZone: cronConfig.recurringPaymentCron.cronTimezone,
    name: 'recurringPaymentCron',
  })
  async handleRecurringPayment() {
    // Only run cron jobs in the first worker process to avoid duplicates
    if (cluster.isMaster) {
      this.logger.log('Skipping cron job in master process');
      return;
    }

    // Get the worker ID - only run in worker with ID 1 (first worker)
    const workerId = cluster.worker?.id;
    if (workerId !== 1) {
      this.logger.log(
        `Skipping cron job in worker ${workerId} (only worker 1 runs cron jobs)`,
      );
      return;
    }

    this.logger.log(
      `Running recurring payment cron job in worker ${process.pid}`,
    );
    const duePayments = await this.orderService.findDuePayments();

    this.logger.log(`Found ${duePayments.length} due payments`);
    for (const order of duePayments) {
      this.logger.log(`Processing order ${order.id}`);
      const billingCycle = order.getProductBilingCycle();
      let extraMetadata = {};
      if (billingCycle === MembershipPeriodEnum.FIXED_TERM_MEMBERSHIP) {
        extraMetadata = {
          is_membership_end: true,
        };
      }
      this.logger.log(`Creating new recurring order for order ${order.id}`);
      const newOrder = await this.orderService.createNewRecurringOrder(order);
      this.logger.log(`New recurring order created for order ${order.id}`);
      if (!this.stripeService.checkStripeInstance()) {
        this.logger.log(`Stripe instance not found, getting stripe secret key`);
        const stripeSecretKey = await this.orderService.getStripeSecretKey(
          order.adminId,
          order.pageId,
        );
        this.logger.log(`Stripe secret key got, setting stripe secret key`);
        await this.stripeService.setSecretKeyStripe(stripeSecretKey);
        this.logger.log(`Stripe secret key set, registering webhook`);
        await this.stripeService.registerWebhook();
      }
      try {
        this.logger.log(`Charging customer for order ${order.id}`);
        await this.stripeService.chargeCustomer(
          newOrder.orderPayments[0],
          order.requestedDomain,
          extraMetadata,
          false,
          newOrder,
        );
        this.logger.log(`Customer charged for order ${order.id}`);
      } catch (error) {
        this.logger.log(
          `Error charging customer for order ${order.id}, marking order as failed, error : ${error}`,
        );
        await this.orderService.markOrderAsFailed(
          newOrder.orderPayments[0],
          error.raw?.message || 'Unknown error',
        );
        this.logger.log(`Order ${order.id} marked as failed`);
      }
    }
  }

  @Cron(cronConfig.setExpiredSubscriptionCron.cronPattern, {
    timeZone: cronConfig.setExpiredSubscriptionCron.cronTimezone,
    name: 'setExpiredSubscriptionCron',
  })
  async handleSetExpiredSubscription() {
    // Only run cron jobs in the first worker process to avoid duplicates
    if (cluster.isMaster) {
      this.logger.log('Skipping cron job in master process');
      return;
    }

    // Get the worker ID - only run in worker with ID 1 (first worker)
    const workerId = cluster.worker?.id;
    if (workerId !== 1) {
      this.logger.log(
        `Skipping cron job in worker ${workerId} (only worker 1 runs cron jobs)`,
      );
      return;
    }

    this.logger.log(
      `Running set expired subscription cron job in worker ${process.pid}`,
    );
    const expiredSubscriptions =
      await this.itemService.findExpiredSubscriptions();
    for (const subscription of expiredSubscriptions) {
      await this.itemService.setExpiredSubscription(subscription);
    }
  }

  @Cron(cronConfig.installmentPaymentCron.cronPattern, {
    timeZone: cronConfig.installmentPaymentCron.cronTimezone,
    name: 'installmentPaymentCron',
  })
  async handleInstallmentPayment() {
    if (cluster.isMaster) {
      this.logger.log('Skipping cron job in master process');
    }

    const workerId = cluster.worker?.id;
    if (workerId !== 1) {
      this.logger.log(
        `Skipping cron job in worker ${workerId} (only worker 1 runs cron jobs)`,
      );
      return;
    }

    this.logger.log(
      `Running installment payment cron job in worker ${process.pid}`,
    );

    const dueInstallmentPayments =
      await this.orderService.findDueInstallmentPayment();

    for (const orderPayment of dueInstallmentPayments) {
      if (!this.stripeService.checkStripeInstance()) {
        const stripeSecretKey = await this.orderService.getStripeSecretKey(
          orderPayment.order.adminId,
          orderPayment.order.pageId,
        );
        await this.stripeService.setSecretKeyStripe(stripeSecretKey);
        await this.stripeService.registerWebhook();
        try {
          await this.stripeService.chargeCustomer(
            orderPayment,
            orderPayment.order.requestedDomain,
            {
              is_installment: true,
            },
            true,
          );
        } catch (error) {
          await this.orderService.markOrderAsFailed(
            orderPayment,
            error.raw.message || 'Unknown error',
          );
        }
      }
    }
  }

  @Cron(cronConfig.reminderSubscriptionCron.cronPattern, {
    timeZone: cronConfig.reminderSubscriptionCron.cronTimezone,
    name: 'reminderSubscriptionCron',
  })
  async handleReminderSubscription() {
    if (cluster.isMaster) {
      this.logger.log('Skipping cron job in master process');
    }

    const workerId = cluster.worker?.id;
    if (workerId !== 1) {
      this.logger.log(
        `Skipping cron job in worker ${workerId} (only worker 1 runs cron jobs)`,
      );
      return;
    }

    this.logger.log(
      `Running reminder subscription cron job in worker ${process.pid}`,
    );

    const dueIn1DaysSubscriptions =
      await this.orderService.findDueInDaysSubscription();

    for (const subscription of dueIn1DaysSubscriptions) {
      await this.emailService.sendReminderSubscriptionEmail(
        subscription.orderUserEmail,
        subscription,
      );
      this.logger.log(
        `Reminder subscription email sent to ${subscription.orderUserEmail}`,
      );
    }
  }
}
