import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Body } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import {
  paymentMethodLabel,
  PaymentMethodTypeEnum,
} from '../master/payment-method/enums/payment-method-enum';
import { StripeService } from '../../config/stripe/stripe.service';
import { UserJwtAuthGuard } from '../auth/guards/user-jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AdminJwtAuthGuard } from '../auth/guards/admin-jwt-auth.guard';
import { OrderQueryDto } from './dto/order-query.dto';
import { MemberJwtAuthGuard } from '../auth/guards/member-jwt-auth.guard';
import Stripe from 'stripe';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrderStatusEnum } from './enum/order-status.enum';
import { EmailService } from 'src/email/email.service';

@Controller('api/v1/order')
export class OrderController {
  constructor(
    private readonly orderService: OrderService,
    private readonly stripeService: StripeService,
    private readonly emailService: EmailService,
  ) {}

  @Post()
  async createOrder(@Body() createOrderDto: CreateOrderDto, @Req() req) {
    createOrderDto.adminId = req.adminId;
    const order = await this.orderService.create(createOrderDto, req.domain);

    let isPaymentStripe = false;
    let stripeSecretKey = null;
    if (
      createOrderDto.paymentMethodTypeId ===
        PaymentMethodTypeEnum.CREDIT_CARD ||
      createOrderDto.paymentMethodTypeId ===
        PaymentMethodTypeEnum.CONVENIENCE_STORE
    ) {
      stripeSecretKey = await this.orderService.getStripeSecretKey(
        createOrderDto.adminId,
        createOrderDto.pageId,
      );

      if (!stripeSecretKey) {
        throw new BadRequestException(
          'Stripe key not setup in admin or page yet!',
        );
      }

      isPaymentStripe = true;
    }

    console.log('order', order);

    await this.emailService.sendOrderCreatedEmail(order.orderUserEmail, order);

    if (isPaymentStripe) {
      await this.stripeService.setSecretKeyStripe(stripeSecretKey);
      await this.stripeService.registerWebhook();

      let session: Stripe.Checkout.Session;
      if (order.isSubscription) {
        session = await this.stripeService.setupPaymentIntent(
          order,
          req.domain,
        );
      } else if (createOrderDto.isInstallment) {
        session = await this.stripeService.createInstallmentPaymentIntent(
          order,
          req.domain,
        );
      } else {
        session = await this.stripeService.createPaymentSession(
          order,
          req.domain,
        );
      }

      await this.orderService.updateCheckoutURL(session.url, order.id);
      return {
        isPaymentStripe,
        data: session,
      };
    }

    return {
      isPaymentStripe,
      data: order,
    };
  }

  @Get('user')
  @UseGuards(UserJwtAuthGuard)
  async getUserOrders(@CurrentUser() user: any) {
    const orders = await this.orderService.getUserOrders(user.id);
    const ordersData = [];
    for (const order of orders) {
      ordersData.push({
        ...order,
        totalSalePrice: order.orderSales.reduce((total, sale) => {
          return total + sale.price * sale.quantity;
        }, 0),
      });
    }
    return ordersData;
  }

  @Get('user/:id')
  @UseGuards(UserJwtAuthGuard)
  async getUserOrderById(@Param('id') id: number) {
    const orderData = await this.orderService.findUserOrderById(id);
    return {
      ...orderData,
      totalSalePrice: orderData.getTotalSalePrice(),
    };
  }

  @Get('admin')
  @UseGuards(AdminJwtAuthGuard)
  async getAdminOrders(@Req() req: any) {
    const {
      page,
      limit,
      searchFieldName,
      searchQuery,
      orderByField,
      orderByDirection,
    } = req.query;
    let field = [];
    let query = [];
    if (searchFieldName && searchQuery) {
      field = searchFieldName.toString().split(',');
      query = searchQuery.toString().split(',');
    }

    const options: OrderQueryDto = {
      paginateOptions: {
        page: Number(page) || 1,
        limit: Number(limit) || 10,
      },
      searchFieldName: field,
      searchQuery: query,
      orderBy: {
        field: orderByField || 'createdAt',
        direction: orderByDirection || 'DESC',
      },
      adminId: req.adminId, // Use domain-based admin_id from middleware
    };
    const orderData = await this.orderService.getAdminOrders(options);
    const orders = [];
    for (const order of orderData.data) {
      orders.push({
        ...order,
        totalSalePrice: order.orderSales.reduce((total, sale) => {
          return total + sale.price * sale.quantity;
        }, 0),
        productName:
          order.orderItems[0].orderItemVariations[0].itemVariation.item.name +
          `${order.orderItems.length > 1 ? ` + ${order.orderItems.length - 1}Products` : ''}`,
        paymentMethod: paymentMethodLabel(order.paymentMethodTypeId),
      });
    }
    return {
      ...orderData,
      data: orders,
    };
  }

  @Get('admin/:id')
  @UseGuards(AdminJwtAuthGuard)
  async getAdminOrderById(@Param('id') id: number, @Req() req: any) {
    const orderData = await this.orderService.findAdminOrderById(id);
    return {
      ...orderData,
      totalSalePrice: orderData.getTotalSalePrice(),
      paymentMethod: paymentMethodLabel(orderData.paymentMethodTypeId),
    };
  }

  @Put('admin/:id')
  @UseGuards(AdminJwtAuthGuard)
  async updateAdminOrder(
    @Param('id') id: number,
    @Body() updateOrderDto: UpdateOrderDto,
    @Req() req: any,
  ) {
    updateOrderDto.adminId = req.adminId;
    const order = await this.orderService.update(
      id,
      updateOrderDto,
      req.domain,
    );
    return {
      ...order,
      totalSalePrice: order.getTotalSalePrice(),
      paymentMethod: paymentMethodLabel(order.paymentMethodTypeId),
    };
  }

  @Post('admin')
  @UseGuards(AdminJwtAuthGuard)
  async createAdminOrder(
    @Body() createOrderDto: UpdateOrderDto,
    @Req() req: any,
  ) {
    createOrderDto.adminId = req.adminId;
    const order = await this.orderService.createAdminOrder(
      createOrderDto,
      req.domain,
    );

    let isPaymentStripe = false;
    let stripeSecretKey = null;
    if (
      createOrderDto.paymentMethodTypeId ===
        PaymentMethodTypeEnum.CREDIT_CARD ||
      createOrderDto.paymentMethodTypeId ===
        PaymentMethodTypeEnum.CONVENIENCE_STORE
    ) {
      stripeSecretKey = await this.orderService.getStripeSecretKey(
        createOrderDto.adminId,
        createOrderDto.pageId,
      );

      if (!stripeSecretKey) {
        throw new BadRequestException(
          'Stripe key not setup in admin or page yet!',
        );
      }

      isPaymentStripe = true;
    }

    if (isPaymentStripe) {
      await this.stripeService.setSecretKeyStripe(stripeSecretKey);
      await this.stripeService.registerWebhook();

      let session: Stripe.Checkout.Session;
      if (order.isSubscription) {
        session = await this.stripeService.setupPaymentIntent(
          order,
          req.domain,
        );
      } else if (createOrderDto.isInstallment) {
        session = await this.stripeService.createInstallmentPaymentIntent(
          order,
          req.domain,
        );
      } else {
        session = await this.stripeService.createPaymentSession(
          order,
          req.domain,
        );
      }

      await this.orderService.updateCheckoutURL(session.url, order.id);
      return {
        isPaymentStripe,
        data: session,
      };
    }

    return {
      isPaymentStripe,
      data: order,
    };
  }

  @Get('admin/data/statistics')
  @UseGuards(AdminJwtAuthGuard)
  async getAdminOrderStats(@Req() req: any) {
    const adminId = req.adminId;
    return this.orderService.getAdminOrderStats(adminId);
  }

  @Patch('admin/:id/status')
  @UseGuards(AdminJwtAuthGuard)
  async updateAdminOrderStatus(
    @Param('id') id: number,
    @Body() updateOrderStatusDto: { statusId: OrderStatusEnum },
  ) {
    return this.orderService.updateOrderStatus(
      id,
      updateOrderStatusDto.statusId,
    );
  }

  @Get('public/detail/:id')
  async getPublicOrderDetail(@Param('id') id: number) {
    const orderData = await this.orderService.findUserOrderById(id);
    return {
      ...orderData,
      totalSalePrice: orderData.getTotalSalePrice(),
    };
  }
}
