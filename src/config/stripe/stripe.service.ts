import { Injectable } from '@nestjs/common';
import { Order } from 'src/app/order/entities/order.entity';
import Stripe from 'stripe';
import { ConfigService } from '@nestjs/config';
import { OrderSale } from 'src/app/order/entities/order-sale.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StripeLogEnum } from './enum/stripe-log.enum';
import { OrderPayment } from 'src/app/order/entities/order-payment.entity';
import { paymentMethodStripe } from 'src/app/master/payment-method/enums/payment-method-enum';
import { OrderService } from 'src/app/order/order.service';
import {
  orderLogTypeLabel,
  OrderLogTypeEnum,
} from 'src/app/order/enum/order-log-type.enum';

@Injectable()
export class StripeService {
  private stripe: Stripe;

  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(OrderPayment)
    private orderPaymentRepository: Repository<OrderPayment>,
    private orderService: OrderService,
  ) {}

  checkStripeInstance() {
    if (!this.stripe) {
      return false;
    }
    return true;
  }

  async setSecretKeyStripe(stripeSecretKey: string) {
    this.stripe = new Stripe(stripeSecretKey, {
      maxNetworkRetries: 2,
    });
  }

  async registerWebhook() {
    const listWebhook = await this.stripe.v2.core.eventDestinations.list({
      include: ['webhook_endpoint.url'],
    });
    const webhookURL = `${this.configService.get('STRIPE_WEBHOOK_URL')}/api/v1/stripe-webhook/receive`;
    for (const webhook of listWebhook.data) {
      const existingUrl = webhook.webhook_endpoint.url;
      if (existingUrl === webhookURL) {
        return true;
      }
    }

    const enabledEvents = [
      'checkout.session.completed',
      'payment_intent.succeeded',
      'payment_intent.processing',
      'payment_intent.requires_action',
      'payment_intent.canceled',
      'charge.succeeded',
      'charge.failed',
      'invoice.paid',
      'setup_intent.succeeded',
    ];

    await this.stripe.v2.core.eventDestinations.create({
      name: 'Passukuru Stripe Webhook',
      type: 'webhook_endpoint',
      event_payload: 'snapshot',
      enabled_events: enabledEvents,
      webhook_endpoint: {
        url: webhookURL,
      },
    });
    return true;
  }

  async createCustomerStripe(order: Order) {
    const checkCustomerByEmail = await this.stripe.customers.list({
      email: order.orderUserEmail,
    });
    if (checkCustomerByEmail.data.length > 0) {
      return checkCustomerByEmail.data[0];
    }
    const customer = await this.stripe.customers.create({
      email: order.orderUserEmail,
      name: order.orderUserName,
    });
    return customer;
  }

  createStripeItemLine(orderSales: OrderSale[]) {
    const lineItem = [];
    for (const orderSale of orderSales) {
      lineItem.push({
        quantity: orderSale.quantity,
        price_data: {
          currency: 'jpy',
          product_data: {
            name: orderSale.name,
          },
          unit_amount: orderSale.price,
        },
      });
    }
    return lineItem;
  }

  async createPaymentSession(order: Order, domain: string) {
    const lineItem = this.createStripeItemLine(order.orderSales);
    const orderPayment = await this.orderPaymentRepository.save({
      adminId: order.adminId,
      orderId: order.id,
      amount: order.paymentPrice,
    });

    const paymentMethod = paymentMethodStripe(order.paymentMethodTypeId);
    const redirectUrl = `${process.env.NODE_ENV === 'production' ? 'https' : 'http'}://${domain}/checkout-success/${order.pageId}`;
    const param: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: [
        paymentMethod as Stripe.Checkout.SessionCreateParams.PaymentMethodType,
      ],
      line_items: lineItem,
      mode: 'payment',
      success_url: `${redirectUrl}?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${redirectUrl}/cancel`,
      customer_email: order.orderUserEmail,
      metadata: {
        order_payment_id: orderPayment.id.toString(),
      },
      payment_intent_data: {
        metadata: {
          order_payment_id: orderPayment.id.toString(),
        },
      },
    };

    const session = await this.stripe.checkout.sessions.create(param);
    await this.orderPaymentRepository.update(orderPayment.id, {
      stripeSessionId: session.id,
    });

    await this.orderService.createOrderLog(
      order.adminId,
      order.id,
      OrderLogTypeEnum.INFO,
      `[${orderLogTypeLabel(OrderLogTypeEnum.INFO)}] Payment session created successfully, session ID: ${session.id}`,
    );
    return session;
  }

  async setupPaymentIntent(order: Order, domain: string) {
    const customer = await this.createCustomerStripe(order);
    const orderPayment = await this.orderPaymentRepository.save({
      adminId: order.adminId,
      orderId: order.id,
      amount: order.paymentPrice,
      stripeCustomerId: customer.id,
    });

    const paymentMethod = paymentMethodStripe(order.paymentMethodTypeId);
    const redirectUrl = `${process.env.NODE_ENV === 'production' ? 'https' : 'http'}://${domain}/checkout-success/setup/${order.pageId}`;
    const param: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: [
        paymentMethod as Stripe.Checkout.SessionCreateParams.PaymentMethodType,
      ],
      mode: 'setup',
      success_url: `${redirectUrl}?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${redirectUrl}/cancel`,
      customer: customer.id,
      setup_intent_data: {
        metadata: {
          order_payment_id: orderPayment.id.toString(),
          user_id: order.userId.toString(),
          initialChargeAmount: order.paymentPrice.toString(),
          domain: domain,
        },
      },
    };

    const session = await this.stripe.checkout.sessions.create(param);
    await this.orderPaymentRepository.update(orderPayment.id, {
      stripeSessionId: session.id,
    });

    await this.orderService.createOrderLog(
      order.adminId,
      order.id,
      OrderLogTypeEnum.INFO,
      `[${orderLogTypeLabel(OrderLogTypeEnum.INFO)}] Setup payment intent created successfully, session ID: ${session.id}`,
    );
    return session;
  }

  async createInstallmentPaymentIntent(order: Order, domain: string) {
    const customer = await this.createCustomerStripe(order);
    await this.orderPaymentRepository.update(
      {
        orderId: order.id,
      },
      {
        stripeCustomerId: customer.id,
      },
    );

    const paymentMethod = paymentMethodStripe(order.paymentMethodTypeId);
    const redirectUrl = `${process.env.NODE_ENV === 'production' ? 'https' : 'http'}://${domain}/checkout-success/${order.pageId}`;
    const param: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: [
        paymentMethod as Stripe.Checkout.SessionCreateParams.PaymentMethodType,
      ],
      mode: 'setup',
      success_url: `${redirectUrl}?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${redirectUrl}/cancel`,
      customer: customer.id,
      setup_intent_data: {
        metadata: {
          order_id: order.id.toString(),
          domain: domain,
          is_installment: order.isInstallment.toString(),
        },
      },
    };
    const session = await this.stripe.checkout.sessions.create(param);
    await this.orderPaymentRepository.update(
      {
        orderId: order.id,
      },
      {
        stripeSessionId: session.id,
      },
    );
    return session;
  }

  async chargeCustomer(
    order: OrderPayment,
    domain: string,
    extraMetadata?: any,
    isInstallment?: boolean,
    orderData?: Order,
  ) {
    // Ensure Stripe instance is initialized
    if (!this.checkStripeInstance()) {
      throw new Error(
        'Stripe instance is not initialized. Please call setSecretKeyStripe() before charging customer.',
      );
    }

    try {
      let amount = order.amount;
      if (isInstallment) {
        amount = order.installmentAmount;
      }
      console.log('orderData', orderData);
      const redirectUrl = `${process.env.NODE_ENV === 'production' ? 'https' : 'http'}://${domain}/order/${order.id}`;
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount: amount,
        currency: 'jpy',
        customer: order.stripeCustomerId,
        payment_method: order.stripePaymentMethodId,
        off_session: true,
        confirm: true,
        metadata: {
          order_payment_id: order.id.toString(),
          is_subscription: orderData
            ? orderData.isSubscription.toString()
            : order.order.isSubscription.toString(),
          ...extraMetadata,
        },
        return_url: `${redirectUrl}/success`,
      });
      console.log('paymentIntent', paymentIntent);

      await this.orderService.createOrderLog(
        order.adminId,
        order.orderId,
        OrderLogTypeEnum.INFO,
        `[${orderLogTypeLabel(OrderLogTypeEnum.SUCCESS)}] Charge customer successfully, payment intent ID: ${paymentIntent.id || 'N/A'}`,
      );
      return paymentIntent;
    } catch (error) {
      console.log('error', error);
      throw error;
    }
  }
}
