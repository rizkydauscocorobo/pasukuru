import { Controller, Post, Body, Req, Res } from '@nestjs/common';
import { Response } from 'express';
import { OrderService } from 'src/app/order/order.service';
import { OrderPayment } from 'src/app/order/entities/order-payment.entity';
import { StripeService } from './stripe.service';
import { OrderStatusEnum } from 'src/app/order/enum/order-status.enum';
import { EmailService } from 'src/email/email.service';
import { OrderLogTypeEnum } from 'src/app/order/enum/order-log-type.enum';
import { orderLogTypeLabel } from 'src/app/order/enum/order-log-type.enum';

@Controller('api/v1/stripe-webhook')
export class StripeWebhookController {
  constructor(
    private readonly orderService: OrderService,
    private readonly stripeService: StripeService,
    private readonly emailService: EmailService,
  ) {}

  @Post('receive')
  async receive(@Body() body: any, @Req() req: Request, @Res() res: Response) {
    const eventType = body.type;
    const orderPaymentId = body.data.object.metadata.order_payment_id;
    const object = body.data.object;
    const transactionMode = body.data.object.mode;
    const isSubscription = body.data.object.metadata.is_subscription;
    const isMembershipEnd = body.data.object.metadata.is_membership_end;
    const isInstallment = body.data.object.metadata.is_installment;

    if (!eventType) {
      return res.status(400).json({
        message: 'No event available',
      });
    }
    let orderPayment: OrderPayment;

    switch (eventType) {
      case 'checkout.session.completed':
        if (transactionMode === 'payment') {
          if (!orderPaymentId) {
            return res.status(400).json({
              message: 'No payment information available',
            });
          }

          const orderPayment =
            await this.orderService.findOrderPaymentById(orderPaymentId);

          if (!orderPayment) {
            return res.status(400).json({
              message: 'Order payment not found',
            });
          }

          if (!orderPayment) {
            return res.status(400).json({
              message: 'Order payment not found',
            });
          }

          if (object.payment_status === 'paid') {
            await this.orderService.completePayment(orderPayment);
            await this.orderService.createOrderLog(
              orderPayment.order.adminId,
              orderPayment.orderId,
              OrderLogTypeEnum.SUCCESS,
              `[${orderLogTypeLabel(OrderLogTypeEnum.SUCCESS)}] Payment completed successfully`,
            );
            return res.status(200).json({
              message: 'Payment completed',
              data: orderPayment,
            });
          }
          return res.status(400).json({
            message: 'Payment not completed',
            data: orderPayment,
          });
        } else if (transactionMode === 'setup') {
          return res.status(200).json({
            message: 'Setup completed',
            data: object,
          });
        }

      case 'payment_intent.succeeded':
        if (!orderPaymentId) {
          return res.status(400).json({
            message: 'No payment information available',
          });
        }

        orderPayment =
          await this.orderService.findOrderPaymentById(orderPaymentId);

        if (!orderPayment) {
          return res.status(400).json({
            message: 'Order payment not found',
          });
        }

        orderPayment.stripePaymentIntentId = object.id;
        const completedOrder = await this.orderService.completePayment(
          orderPayment,
          isMembershipEnd,
          isInstallment,
        );

        if (isSubscription === 'true') {
          if (!isMembershipEnd) {
            await this.orderService.calculateNextPaymentDue(completedOrder);
            await this.orderService.attachSubscription(
              completedOrder,
              completedOrder.orderPayments[0],
            );

            await this.emailService.sendSubscriptionAttachedEmail(
              completedOrder.orderUserEmail,
              completedOrder,
            );
          } else {
            await this.orderService.inactiveSubscription(completedOrder);
          }
        } else {
          await this.emailService.sendOrderPaidEmail(
            completedOrder.orderUserEmail,
            completedOrder,
          );
        }

        return res.status(200).json({
          message: 'Payment intent succeeded',
          data: orderPayment,
        });

      case 'setup_intent.succeeded':
        if (!isInstallment) {
          orderPayment =
            await this.orderService.findOrderPaymentById(orderPaymentId);
          const paymentMethodId = object.payment_method;
          const domain = object.metadata.domain;
          orderPayment.stripePaymentMethodId = paymentMethodId;

          await this.orderService.updateOrderPayment(orderPayment);

          // Initialize Stripe instance if not already initialized
          if (!this.stripeService.checkStripeInstance()) {
            const stripeSecretKey = await this.orderService.getStripeSecretKey(
              orderPayment.order.adminId,
              orderPayment.order.pageId,
            );
            if (!stripeSecretKey) {
              return res.status(400).json({
                message: 'Stripe key not found for this order',
              });
            }
            await this.stripeService.setSecretKeyStripe(stripeSecretKey);
          }

          try {
            await this.stripeService.chargeCustomer(orderPayment, domain);
          } catch (error) {
            let messageError = 'Unknown error';
            if (error.raw) {
              messageError = error.raw.message || 'Unknown error';
            }
            await this.orderService.markOrderAsFailed(
              orderPayment,
              messageError,
            );
            return res.status(500).json({
              message: 'Setup intent failed',
              data: object,
              error: messageError,
            });
          }
        } else {
          const orderId = object.metadata.order_id;
          const orderPayments =
            await this.orderService.findOrderPaymentByOrderId(orderId);
          if (!orderPayments) {
            return res.status(400).json({
              message: 'Order payment not found',
            });
          }
          for (const orderPayment of orderPayments) {
            orderPayment.stripePaymentMethodId = object.payment_method;
            await this.orderService.updateOrderPayment(orderPayment);
          }
        }

        return res.status(200).json({
          message: 'Setup intent succeeded',
          data: object,
        });

      case 'charge.succeeded':
        return res.status(200).json({
          message: 'Charge succeeded',
          data: object,
        });
      case 'charge.failed':
        console.log('charge failed', object);
        await this.orderService.updateOrderPaymentStatus(
          orderPaymentId,
          OrderStatusEnum.PAYMENT_FAILED,
        );

        await this.orderService.createOrderLog(
          orderPayment.order.adminId,
          orderPayment.orderId,
          OrderLogTypeEnum.ERROR,
          `[${orderLogTypeLabel(OrderLogTypeEnum.ERROR)}] Charge failed`,
        );
        return res.status(200).json({
          message: 'Charge failed',
          data: object,
        });
    }
  }
}
