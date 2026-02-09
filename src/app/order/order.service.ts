import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, DataSource, IsNull, Not, Repository, In } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { OrderCost } from './entities/order-cost.entity';
import { OrderPayment } from './entities/order-payment.entity';
import { OrderLog } from './entities/order-log.entity';
import { OrderProfit } from './entities/order-profit.entity';
import { OrderSale } from './entities/order-sale.entity';
import { CreateOrderDto, CreateUserOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { AuthService } from '../auth/auth.service';
import { PageService } from '../master/page/page.service';
import { OrderStatusEnum } from './enum/order-status.enum';
import { Item } from '../master/item/entities/item.entity';
import { ItemStatus } from '../master/item/entities/item-status.entity';
import { OrderItemVariation } from './entities/order-item-variation.entity';
import { OrderItemVariationItemOptionValue } from './entities/order-item-variation-item-option-value.entity';
import { ItemVariation } from '../master/item/entities/item-variation.entity';
import { SaleTypeEnum } from './enum/sale-type.enum';
import { MembershipPeriodEnum } from '../master/item/enums/membership-period-enum';
import { ItemOptionValue } from '../master/item/entities/item-option-value.entity';
import { ShippingMethodVariation } from '../master/shipping-method/entities/shipping-method-variation.entity';
import { AgentService } from '../master/agent/agent.service';
import { ItemService } from '../master/item/item.service';
import { OrderQueryDto } from './dto/order-query.dto';
import { PaginateData } from 'src/types/pagination';
import { MembershipCycleEnum } from '../master/item/enums/membership-cycle-enum';
import { AttachSubscriptionDto } from '../master/item/dto/attach-subscription.dto';
import { ItemSubscriptionStatusEnum } from '../master/item/enums/item-subscription-status-enum';
import { InstallmentCycleEnum } from './enum/installment-type.enum';
import { InstallmentStatusEnum } from './enum/installment-status.enum';
import { RecurringPaymentStatusEnum } from './enum/recurring-payment-status.enum';
import { OrderLogTypeEnum } from './enum/order-log-type.enum';
import { orderLogTypeLabel } from './enum/order-log-type.enum';
import { UserService } from '../master/user/user.service';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
    @InjectRepository(OrderSale)
    private orderSaleRepository: Repository<OrderSale>,
    @InjectRepository(OrderCost)
    private orderCostRepository: Repository<OrderCost>,
    @InjectRepository(OrderProfit)
    private orderProfitRepository: Repository<OrderProfit>,
    @InjectRepository(OrderPayment)
    private orderPaymentRepository: Repository<OrderPayment>,
    @InjectRepository(OrderLog)
    private orderLogRepository: Repository<OrderLog>,
    private dataSource: DataSource,
    private authService: AuthService,
    private pageService: PageService,
    private agentService: AgentService,
    private itemService: ItemService,
    private userService: UserService,
  ) {}

  async findOne(id: number): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: {
        id,
      },
      relations: [
        'orderSales',
        'orderSales.itemVariation',
        'orderSales.itemVariation.item',
        'page',
        'orderItems',
        'orderItems.item',
        'orderPayments',
      ],
    });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    return order;
  }

  async updateCheckoutURL(url: string, orderId: number) {
    await this.orderRepository.update(orderId, {
      stripeCheckoutSessionUrl: url,
    });
  }

  async create(createOrderDto: CreateOrderDto, domain: string): Promise<Order> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();

    try {
      await queryRunner.startTransaction();
      const itemIds = (createOrderDto.orderItems || []).map((oi) => oi.itemId);
      const items = itemIds.length
        ? await queryRunner.manager.find(Item, {
            where: { id: In(itemIds) },
          })
        : [];
      const hasSubscriptionItem = items.some((it) => it.is_subscription);
      const hasInstallmentAvailableItem = items.some(
        (it) => it.is_available_installment,
      );
      let depthAgent = null;
      if (!createOrderDto.userId) {
        const user = await this.userService.findOneByEmail(
          createOrderDto.orderUserEmail,
          createOrderDto.adminId,
        );
        if (user) {
          createOrderDto.userId = user.id;
        } else {
          const userData: CreateUserOrderDto = {
            adminId: createOrderDto.adminId,
            name: createOrderDto.orderUserName,
            name_kana: createOrderDto.orderUserNameKana,
            email: createOrderDto.orderUserEmail,
            tel: createOrderDto.orderUserTel,
            pref_type_id: createOrderDto.orderUserPrefTypeId,
            address: createOrderDto.orderUserAddress,
            post_code: createOrderDto.orderPostCode,
            date_of_birth: createOrderDto.orderUserDateOfBirth,
          };
          const user = await this.authService.createUserOrder(userData);
          createOrderDto.userId = user.id;
        }

        if (createOrderDto.agentUID) {
          const agent = await this.agentService.getAgentByUID(
            createOrderDto.agentUID,
          );
          await this.authService.updateUserReferralId(user.id, agent.id);
          createOrderDto.agentUID = agent.uid;
        }
      } else {
        const user = await this.authService.findOneUser(createOrderDto.userId);
        if (user.agentReferralId) {
          const agent = await this.agentService.findOneByAgentId(
            user.agentReferralId,
          );
          createOrderDto.agentUID = agent.uid;
        } else if (createOrderDto.agentUID) {
          const agent = await this.agentService.getAgentByUID(
            createOrderDto.agentUID,
          );
          await this.authService.updateUserReferralId(
            createOrderDto.userId,
            agent.id,
          );
          createOrderDto.agentUID = agent.uid;
        }
      }

      if (!createOrderDto.pageId) {
        const page = await this.pageService.findBySlug(createOrderDto.pageSlug);
        createOrderDto.pageId = page.id;
      }

      if (createOrderDto.agentUID) {
        const agent = await this.agentService.getAgentByUID(
          createOrderDto.agentUID,
        );

        createOrderDto.agentId = agent.id;
        depthAgent = await this.agentService.getDepthAgent(agent.id);
      }

      createOrderDto.statusTypeId = OrderStatusEnum.PENDING;
      const order = await queryRunner.manager.save(Order, {
        ...createOrderDto,
        paymentPrice: createOrderDto.totalPrice,
        isSubscription: hasSubscriptionItem,
        requestedDomain: domain,
      });

      // Create order items
      for (const orderItem of createOrderDto.orderItems) {
        const shippingMethodVariationId = orderItem.shippingMethodVariationId;
        const shippingMethodVariation = await queryRunner.manager.findOne(
          ShippingMethodVariation,
          {
            where: {
              id: shippingMethodVariationId,
            },
          },
        );
        const item = await queryRunner.manager.findOne(Item, {
          where: {
            id: orderItem.itemId,
          },
        });
        const itemVariation = await queryRunner.manager.findOne(ItemVariation, {
          where: {
            id: orderItem.itemVariationId,
          },
          relations: ['itemVariationProfits'],
        });
        const itemStatus = await queryRunner.manager.findOne(ItemStatus, {
          where: {
            item: { id: orderItem.itemId },
            isEnabled: true,
          },
        });

        if (!itemStatus) {
          throw new NotFoundException('Item status not found');
        }

        orderItem.itemStatusId = itemStatus.id;
        const createdOrderItem = await queryRunner.manager.save(OrderItem, {
          adminId: createOrderDto.adminId,
          orderId: order.id,
          itemId: orderItem.itemId,
          itemVariationId: orderItem.itemVariationId,
          itemStatusId: orderItem.itemStatusId,
          isSubscription: item.is_subscription,
          shippingMethodVariationId: shippingMethodVariationId,
        });

        const createdOrderItemVariation = await queryRunner.manager.save(
          OrderItemVariation,
          {
            adminId: createOrderDto.adminId,
            orderItemId: createdOrderItem.id,
            itemVariationId: orderItem.itemVariationId,
            quantity: orderItem.quantity,
          },
        );

        const orderSales = [
          {
            adminId: createOrderDto.adminId,
            name: `${item.name} - ${itemVariation.name}`,
            orderId: order.id,
            itemId: orderItem.itemId,
            quantity: orderItem.quantity,
            price: orderItem.price,
            itemVariationId: orderItem.itemVariationId,
            itemOptionValueId: null,
            isSubscription: item.is_subscription,
            saleTypeId: SaleTypeEnum.ITEM_SALE,
          },
        ];

        if (itemVariation.initial_price > 0) {
          orderSales.push({
            adminId: createOrderDto.adminId,
            name: `${item.name} - ${itemVariation.name}`,
            orderId: order.id,
            itemId: orderItem.itemId,
            quantity: orderItem.quantity,
            price: itemVariation.initial_price,
            itemVariationId: orderItem.itemVariationId,
            itemOptionValueId: null,
            isSubscription: item.is_subscription,
            saleTypeId: SaleTypeEnum.ITEM_INITIAL_SALE,
          });
        }

        for (const itemOptionValue of orderItem.itemOptionValues) {
          const foundItemOptionValue = await queryRunner.manager.findOne(
            ItemOptionValue,
            {
              where: {
                id: itemOptionValue.itemOptionValueId,
              },
            },
          );
          await queryRunner.manager.save(OrderItemVariationItemOptionValue, {
            adminId: createOrderDto.adminId,
            orderItemVariationId: createdOrderItemVariation.id,
            itemOptionValueId: itemOptionValue.itemOptionValueId,
            isEnabled: true,
          });

          orderSales.push({
            adminId: createOrderDto.adminId,
            name: `${item.name} - ${itemVariation.name} - ${foundItemOptionValue.name}`,
            orderId: order.id,
            itemId: orderItem.itemId,
            quantity: 1,
            price: foundItemOptionValue.price,
            itemVariationId: orderItem.itemVariationId,
            itemOptionValueId: foundItemOptionValue.id,
            isSubscription: item.is_subscription,
            saleTypeId: SaleTypeEnum.ITEM_OPTION,
          });
        }

        if (shippingMethodVariation) {
          console.log(shippingMethodVariation);
          orderSales.push({
            adminId: createOrderDto.adminId,
            name: `${item.name} - ${itemVariation.name} - ${shippingMethodVariation.name}`,
            orderId: order.id,
            itemId: orderItem.itemId,
            quantity: 1,
            price: shippingMethodVariation.price,
            itemVariationId: null,
            itemOptionValueId: null,
            isSubscription: false,
            saleTypeId: SaleTypeEnum.SHIPPING_FEE,
          });
        }

        await queryRunner.manager.save(OrderSale, orderSales);

        const orderCost = {
          adminId: createOrderDto.adminId,
          orderId: order.id,
          name: `${item.name} - ${itemVariation.name}`,
          quantity: orderItem.quantity,
          cost: itemVariation.cost,
        };

        await queryRunner.manager.save(OrderCost, orderCost);

        // Create order profit
        if (depthAgent) {
          for (const itemVariationProfit of itemVariation.itemVariationProfits) {
            const profitTargetLevel = itemVariationProfit.profit_target_level;
            const profitDepthAgent = depthAgent[profitTargetLevel];
            const profitPrice = await this.itemService.calculateProfit(
              itemVariationProfit.id,
            );
            if (profitDepthAgent) {
              await queryRunner.manager.save(OrderProfit, {
                adminId: createOrderDto.adminId,
                itemVariationId: orderItem.itemVariationId,
                profitTargetLevel: profitTargetLevel,
                orderId: order.id,
                agentId: profitDepthAgent.id,
                quantity: orderItem.quantity,
                profit: profitPrice,
              });
            }
          }
        }
      }

      if (hasInstallmentAvailableItem) {
        await queryRunner.manager.update(Order, order.id, {
          statusTypeId: OrderStatusEnum.INSTALLMENT_OPEN,
          installmentCycleId: createOrderDto.installmentCycleId,
          paymentPrice: createOrderDto.totalPrice,
        });

        let paymentTerms;

        switch (createOrderDto.installmentCycleId) {
          case InstallmentCycleEnum.THREE_MONTH:
            paymentTerms = 3;
            break;
          case InstallmentCycleEnum.SIX_MONTH:
            paymentTerms = 6;
            break;
          case InstallmentCycleEnum.ONE_YEAR:
            paymentTerms = 12;
            break;
          default:
            throw new BadRequestException('Invalid installment cycle');
        }

        for (let i = 0; i < paymentTerms; i++) {
          await queryRunner.manager.save(OrderPayment, {
            adminId: createOrderDto.adminId,
            orderId: order.id,
            amount: createOrderDto.totalPrice,
            installmentNumber: i + 1,
            installmentAmount: createOrderDto.totalPrice / paymentTerms,
            installmentDueDate: new Date(
              new Date().setMonth(new Date().getMonth() + i + 1),
            ),
          });
        }
      }

      await queryRunner.manager.save(OrderLog, {
        adminId: createOrderDto.adminId,
        orderId: order.id,
        logTypeId: OrderLogTypeEnum.SUCCESS,
        message: `[${orderLogTypeLabel(OrderLogTypeEnum.SUCCESS)}] Order created successfully`,
      });

      await queryRunner.commitTransaction();

      return this.findOne(order.id);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async update(
    id: number,
    updateOrderDto: UpdateOrderDto,
    domain?: string,
  ): Promise<Order> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();

    try {
      await queryRunner.startTransaction();
      const existingOrder = await this.orderRepository.findOne({
        where: { id },
        relations: [
          'orderItems',
          'orderItems.orderItemVariations',
          'orderItems.orderItemVariations.orderItemVariationItemOptionValues',
          'orderSales',
          'orderCosts',
          'orderProfits',
          'orderPayments',
        ],
      });
      if (!existingOrder) {
        throw new NotFoundException(`Order with ID ${id} not found`);
      }

      const itemIdsForAggregation =
        updateOrderDto.orderItems && updateOrderDto.orderItems.length > 0
          ? updateOrderDto.orderItems.map((oi) => oi.itemId)
          : existingOrder.orderItems.map((oi) => oi.itemId);
      const aggItems = itemIdsForAggregation.length
        ? await queryRunner.manager.find(Item, {
            where: { id: In(itemIdsForAggregation) },
          })
        : [];
      const hasSubscriptionItem = aggItems.some((it) => it.is_subscription);
      const hasInstallmentAvailableItem = aggItems.some(
        (it) => it.is_available_installment,
      );

      let depthAgent = null;
      // if (updateOrderDto.userId) {
      //   const user = await this.authService.findOneUser(updateOrderDto.userId);
      //   if (!user) {
      //     throw new NotFoundException(
      //       `User with ID ${updateOrderDto.userId} not found`,
      //     );
      //   }

      //   if (user.agentReferralId) {
      //     const agent = await this.agentService.findOneByAgentId(
      //       user.agentReferralId,
      //     );
      //     updateOrderDto.agentUID = agent.uid;
      //   } else if (updateOrderDto.agentUID) {
      //     const agent = await this.agentService.getAgentByUID(
      //       updateOrderDto.agentUID,
      //     );
      //     await this.authService.updateUserReferralId(
      //       updateOrderDto.userId,
      //       agent.id,
      //     );
      //     updateOrderDto.agentUID = agent.uid;
      //   }
      // } else if (existingOrder.userId && updateOrderDto.agentUID) {
      //   const agent = await this.agentService.getAgentByUID(
      //     updateOrderDto.agentUID,
      //   );
      //   await this.authService.updateUserReferralId(
      //     existingOrder.userId,
      //     agent.id,
      //   );
      //   updateOrderDto.agentUID = agent.uid;
      // }
      if (updateOrderDto.agentId !== existingOrder.agentId) {
        const agent = await this.agentService.findOneByAgentId(
          updateOrderDto.agentId,
        );

        updateOrderDto.agentUID = agent.uid;
      }

      if (!updateOrderDto.pageId && updateOrderDto.pageSlug) {
        const page = await this.pageService.findBySlug(updateOrderDto.pageSlug);
        updateOrderDto.pageId = page.id;
      }

      if (updateOrderDto.agentUID) {
        const agent = await this.agentService.getAgentByUID(
          updateOrderDto.agentUID,
        );
        updateOrderDto.agentId = agent.id;
        depthAgent = await this.agentService.getDepthAgent(agent.id);
      }

      const {
        orderItems: _updateOrderItems,
        orderSales: _updateOrderSales,
        orderCosts: _updateOrderCosts,
        orderProfits: _updateOrderProfits,
        orderPostCode,
        agentUID,
        ...basicOrderFields
      } = updateOrderDto;

      const orderUpdatePayload: Partial<Order> = {
        ...basicOrderFields,
        orderUserPostCode: orderPostCode,
      } as any;

      orderUpdatePayload.isSubscription = hasSubscriptionItem;
      if (domain) {
        orderUpdatePayload.requestedDomain = domain;
      }

      await queryRunner.manager.update(Order, id, orderUpdatePayload);

      if (updateOrderDto.orderItems && updateOrderDto.orderItems.length > 0) {
        const existingOrderItemIds = existingOrder.orderItems.map(
          (oi) => oi.id,
        );
        if (existingOrderItemIds.length > 0) {
          const existingOrderItemVariationIds = existingOrder.orderItems
            .flatMap((oi) => oi.orderItemVariations)
            .map((oiv) => oiv.id);

          if (existingOrderItemVariationIds.length > 0) {
            await queryRunner.manager.delete(
              OrderItemVariationItemOptionValue,
              {
                orderItemVariationId: In(existingOrderItemVariationIds),
              },
            );
          }

          await queryRunner.manager.delete(OrderItemVariation, {
            orderItemId: In(existingOrderItemIds),
          });
          await queryRunner.manager.delete(OrderItem, {
            orderId: id,
          });
        }

        await queryRunner.manager.softDelete(OrderSale, { orderId: id });
        await queryRunner.manager.softDelete(OrderCost, { orderId: id });
        await queryRunner.manager.softDelete(OrderProfit, { orderId: id });

        for (const orderItem of updateOrderDto.orderItems) {
          const shippingMethodVariationId =
            orderItem.shippingMethodVariationId ?? null;
          const shippingMethodVariation = shippingMethodVariationId
            ? await queryRunner.manager.findOne(ShippingMethodVariation, {
                where: { id: shippingMethodVariationId },
              })
            : null;

          const itemEntity = await queryRunner.manager.findOne(Item, {
            where: { id: orderItem.itemId },
          });

          const itemStatus = await queryRunner.manager.findOne(ItemStatus, {
            where: { item: { id: orderItem.itemId }, isEnabled: true },
          });

          const itemStatusId = orderItem.itemStatusId ?? itemStatus?.id;
          if (!itemStatusId) {
            throw new NotFoundException('Item status not found');
          }

          const updatedOrderItem = await queryRunner.manager.save(OrderItem, {
            adminId: updateOrderDto.adminId ?? existingOrder.adminId,
            orderId: id,
            itemId: orderItem.itemId,
            itemStatusId: itemStatusId,
            isSubscription: itemEntity?.is_subscription ?? false,
            shippingMethodVariationId: shippingMethodVariationId,
          });

          const orderSales: any[] = [];
          const orderCosts: any[] = [];
          let lastItemVariation: ItemVariation = null as any;

          for (const orderItemVariation of orderItem.orderItemVariations ||
            []) {
            const itemVariation = await queryRunner.manager.findOne(
              ItemVariation,
              {
                where: { id: orderItemVariation.itemVariationId },
                relations: ['itemVariationProfits'],
              },
            );
            lastItemVariation = itemVariation as any;

            const updatedOrderItemVariation = await queryRunner.manager.save(
              OrderItemVariation,
              {
                adminId: updateOrderDto.adminId ?? existingOrder.adminId,
                orderItemId: updatedOrderItem.id,
                itemVariationId: orderItemVariation.itemVariationId,
                quantity: orderItemVariation.quantity,
              },
            );

            orderSales.push({
              adminId: updateOrderDto.adminId ?? existingOrder.adminId,
              name: `${itemEntity.name} - ${itemVariation.name}`,
              orderId: id,
              itemId: orderItem.itemId,
              quantity: orderItemVariation.quantity,
              price: itemVariation.price,
              itemVariationId: orderItemVariation.itemVariationId,
              itemOptionValueId: null,
              isSubscription: itemEntity.is_subscription,
              saleTypeId: SaleTypeEnum.ITEM_SALE,
            });

            if (itemVariation.initial_price > 0) {
              orderSales.push({
                adminId: updateOrderDto.adminId ?? existingOrder.adminId,
                name: `${itemEntity.name} - ${itemVariation.name}`,
                orderId: id,
                itemId: orderItem.itemId,
                quantity: orderItemVariation.quantity,
                price: itemVariation.initial_price,
                itemVariationId: orderItemVariation.itemVariationId,
                itemOptionValueId: null,
                isSubscription: itemEntity.is_subscription,
                saleTypeId: SaleTypeEnum.ITEM_INITIAL_SALE,
              });
            }

            for (const optionValue of orderItemVariation.orderItemVariationItemOptionValues ||
              []) {
              const foundItemOptionValue = await queryRunner.manager.findOne(
                ItemOptionValue,
                {
                  where: { id: optionValue.itemOptionValueId },
                },
              );
              await queryRunner.manager.save(
                OrderItemVariationItemOptionValue,
                {
                  adminId: updateOrderDto.adminId ?? existingOrder.adminId,
                  orderItemVariationId: updatedOrderItemVariation.id,
                  itemOptionValueId: optionValue.itemOptionValueId,
                  isEnabled: true,
                },
              );

              orderSales.push({
                adminId: updateOrderDto.adminId ?? existingOrder.adminId,
                name: `${itemEntity.name} - ${itemVariation.name} - ${foundItemOptionValue.name}`,
                orderId: id,
                itemId: orderItem.itemId,
                quantity: 1,
                price: foundItemOptionValue.price,
                itemVariationId: orderItemVariation.itemVariationId,
                itemOptionValueId: foundItemOptionValue.id,
                isSubscription: itemEntity.is_subscription,
                saleTypeId: SaleTypeEnum.ITEM_OPTION,
              });
            }

            orderCosts.push({
              adminId: updateOrderDto.adminId ?? existingOrder.adminId,
              orderId: id,
              name: `${itemEntity.name} - ${itemVariation.name}`,
              quantity: orderItemVariation.quantity,
              cost: itemVariation.cost,
            });

            if (depthAgent) {
              console.log('depthAgent', depthAgent);
              for (const itemVariationProfit of itemVariation.itemVariationProfits) {
                const profitTargetLevel =
                  itemVariationProfit.profit_target_level;
                const profitDepthAgent = depthAgent[profitTargetLevel];
                const profitPrice = await this.itemService.calculateProfit(
                  itemVariationProfit.id,
                );
                if (profitDepthAgent) {
                  await queryRunner.manager.save(OrderProfit, {
                    adminId: updateOrderDto.adminId ?? existingOrder.adminId,
                    itemVariationId: orderItemVariation.itemVariationId,
                    profitTargetLevel: profitTargetLevel,
                    orderId: id,
                    agentId: profitDepthAgent.id,
                    quantity: orderItemVariation.quantity,
                    profit: profitPrice,
                  });
                }
              }
            }
          }

          if (shippingMethodVariation) {
            const variationName = lastItemVariation
              ? (lastItemVariation as any).name
              : '';
            orderSales.push({
              adminId: updateOrderDto.adminId ?? existingOrder.adminId,
              name: `${itemEntity.name} - ${variationName} - ${shippingMethodVariation.name}`,
              orderId: id,
              itemId: orderItem.itemId,
              quantity: 1,
              price: shippingMethodVariation.price,
              itemVariationId: null,
              itemOptionValueId: null,
              isSubscription: false,
              saleTypeId: SaleTypeEnum.SHIPPING_FEE,
            });
          }

          await queryRunner.manager.save(OrderSale, orderSales);
          await queryRunner.manager.save(OrderCost, orderCosts);
        }
      }

      if (updateOrderDto.orderSales && updateOrderDto.orderSales.length > 0) {
        await queryRunner.manager.softDelete(OrderSale, { orderId: id });
        for (const sale of updateOrderDto.orderSales) {
          await queryRunner.manager.save(OrderSale, {
            adminId: updateOrderDto.adminId ?? existingOrder.adminId,
            orderId: id,
            name: sale.name,
            price: sale.price,
            quantity: sale.quantity,
            itemId: sale.itemId ?? null,
            itemVariationId: sale.itemVariationId ?? null,
            itemOptionValueId: sale.itemOptionValueId ?? null,
            saleTypeId: sale.saleTypeId ?? 999,
            isSubscription: false,
          });
        }
      }

      if (updateOrderDto.orderCosts && updateOrderDto.orderCosts.length > 0) {
        await queryRunner.manager.delete(OrderCost, { orderId: id });
        for (const cost of updateOrderDto.orderCosts) {
          await queryRunner.manager.save(OrderCost, {
            adminId: updateOrderDto.adminId ?? existingOrder.adminId,
            orderId: id,
            name: cost.name,
            cost: cost.cost,
            quantity: cost.quantity,
          });
        }
      }

      if (
        updateOrderDto.orderProfits &&
        updateOrderDto.orderProfits.length > 0
      ) {
        await queryRunner.manager.softDelete(OrderProfit, { orderId: id });
        for (const profit of updateOrderDto.orderProfits) {
          await queryRunner.manager.save(OrderProfit, {
            adminId: updateOrderDto.adminId ?? existingOrder.adminId,
            orderId: id,
            agentId: profit.agentId,
            profitTargetLevel: profit.profitTargetLevel,
            profit: profit.profit,
            quantity: profit.quantity,
            itemVariationId: profit.itemVariationId ?? null,
          });
        }
      }

      if (hasInstallmentAvailableItem) {
        await queryRunner.manager.update(Order, id, {
          statusTypeId: OrderStatusEnum.INSTALLMENT_OPEN,
          installmentCycleId: updateOrderDto.installmentCycleId,
          paymentPrice: updateOrderDto.totalPrice,
        });

        let paymentTerms;
        switch (updateOrderDto.installmentCycleId) {
          case InstallmentCycleEnum.THREE_MONTH:
            paymentTerms = 3;
            break;
          case InstallmentCycleEnum.SIX_MONTH:
            paymentTerms = 6;
            break;
          case InstallmentCycleEnum.ONE_YEAR:
            paymentTerms = 12;
            break;
          default:
            throw new BadRequestException('Invalid installment cycle');
        }

        const existingPayments = await this.orderPaymentRepository.find({
          where: { orderId: id },
        });
        const unpaidPaymentIds = existingPayments
          .filter((p) => !p.paidAt)
          .map((p) => p.id);
        if (unpaidPaymentIds.length > 0) {
          await queryRunner.manager.delete(OrderPayment, {
            id: In(unpaidPaymentIds),
          });
        }

        for (let i = 0; i < paymentTerms; i++) {
          await queryRunner.manager.save(OrderPayment, {
            adminId: updateOrderDto.adminId ?? existingOrder.adminId,
            orderId: id,
            amount: updateOrderDto.totalPrice,
            installmentNumber: i + 1,
            installmentAmount: updateOrderDto.totalPrice / paymentTerms,
            installmentDueDate: new Date(
              new Date().setMonth(new Date().getMonth() + i + 1),
            ),
          });
        }
      }

      await queryRunner.commitTransaction();
      return this.findOne(id);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async createAdminOrder(
    createOrderDto: UpdateOrderDto,
    domain?: string,
  ): Promise<Order> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();

    try {
      await queryRunner.startTransaction();

      const itemIds = (createOrderDto.orderItems || []).map((oi) => oi.itemId);
      const items = itemIds.length
        ? await queryRunner.manager.find(Item, {
            where: { id: In(itemIds) },
          })
        : [];
      const hasSubscriptionItem = items.some((it) => it.is_subscription);
      console.log(items);
      const hasInstallmentAvailableItem = items.some(
        (it) => it.is_available_installment,
      );

      let depthAgent = null;

      if (!createOrderDto.pageId && createOrderDto.pageSlug) {
        const page = await this.pageService.findBySlug(createOrderDto.pageSlug);
        createOrderDto.pageId = page.id;
      }

      if (createOrderDto.agentId) {
        const agent = await this.agentService.findOneByAgentId(
          createOrderDto.agentId,
        );
        createOrderDto.agentUID = agent.uid;
      }

      if (createOrderDto.agentUID) {
        const agent = await this.agentService.getAgentByUID(
          createOrderDto.agentUID,
        );
        createOrderDto.agentId = agent.id;
        depthAgent = await this.agentService.getDepthAgent(agent.id);
      }

      const {
        orderItems: _orderItems,
        orderSales: _orderSales,
        orderCosts: _orderCosts,
        orderProfits: _orderProfits,
        orderPostCode,
        agentUID,
        ...basicOrderFields
      } = createOrderDto as any;

      const orderCreatePayload: Partial<Order> = {
        ...basicOrderFields,
        orderUserPostCode: orderPostCode,
        isSubscription: hasSubscriptionItem,
        requestedDomain: domain,
      } as any;

      if (!orderCreatePayload.statusTypeId) {
        orderCreatePayload.statusTypeId = OrderStatusEnum.PENDING;
      }

      if (hasInstallmentAvailableItem) {
        orderCreatePayload.isInstallment = true;
      }

      const order = await queryRunner.manager.save(Order, orderCreatePayload);

      if (createOrderDto.orderItems && createOrderDto.orderItems.length > 0) {
        for (const orderItem of createOrderDto.orderItems) {
          const shippingMethodVariationId =
            orderItem.shippingMethodVariationId ?? null;
          const shippingMethodVariation = shippingMethodVariationId
            ? await queryRunner.manager.findOne(ShippingMethodVariation, {
                where: { id: shippingMethodVariationId },
              })
            : null;

          const itemEntity = await queryRunner.manager.findOne(Item, {
            where: { id: orderItem.itemId },
          });

          const itemStatus = await queryRunner.manager.findOne(ItemStatus, {
            where: { item: { id: orderItem.itemId }, isEnabled: true },
          });

          const itemStatusId = orderItem.itemStatusId ?? itemStatus?.id;
          if (!itemStatusId) {
            throw new NotFoundException('Item status not found');
          }

          const createdOrderItem = await queryRunner.manager.save(OrderItem, {
            adminId: createOrderDto.adminId,
            orderId: order.id,
            itemId: orderItem.itemId,
            itemStatusId: itemStatusId,
            isSubscription: itemEntity?.is_subscription ?? false,
            shippingMethodVariationId: shippingMethodVariationId,
          });

          const orderSales: any[] = [];
          const orderCosts: any[] = [];
          let lastItemVariation: ItemVariation = null as any;

          for (const orderItemVariation of orderItem.orderItemVariations ||
            []) {
            const itemVariation = await queryRunner.manager.findOne(
              ItemVariation,
              {
                where: { id: orderItemVariation.itemVariationId },
                relations: ['itemVariationProfits'],
              },
            );
            lastItemVariation = itemVariation as any;

            const createdOrderItemVariation = await queryRunner.manager.save(
              OrderItemVariation,
              {
                adminId: createOrderDto.adminId ?? order.adminId,
                orderItemId: createdOrderItem.id,
                itemVariationId: orderItemVariation.itemVariationId,
                quantity: orderItemVariation.quantity,
              },
            );

            orderSales.push({
              adminId: createOrderDto.adminId ?? order.adminId,
              name: `${itemEntity.name} - ${itemVariation.name}`,
              orderId: order.id,
              itemId: orderItem.itemId,
              quantity: orderItemVariation.quantity,
              price: itemVariation.price,
              itemVariationId: orderItemVariation.itemVariationId,
              itemOptionValueId: null,
              isSubscription: itemEntity.is_subscription,
              saleTypeId: SaleTypeEnum.ITEM_SALE,
            });

            if (itemVariation.initial_price > 0) {
              orderSales.push({
                adminId: createOrderDto.adminId ?? order.adminId,
                name: `${itemEntity.name} - ${itemVariation.name}`,
                orderId: order.id,
                itemId: orderItem.itemId,
                quantity: orderItemVariation.quantity,
                price: itemVariation.initial_price,
                itemVariationId: orderItemVariation.itemVariationId,
                itemOptionValueId: null,
                isSubscription: itemEntity.is_subscription,
                saleTypeId: SaleTypeEnum.ITEM_INITIAL_SALE,
              });
            }

            for (const optionValue of orderItemVariation.orderItemVariationItemOptionValues ||
              []) {
              const foundItemOptionValue = await queryRunner.manager.findOne(
                ItemOptionValue,
                {
                  where: { id: optionValue.itemOptionValueId },
                },
              );
              await queryRunner.manager.save(
                OrderItemVariationItemOptionValue,
                {
                  adminId: createOrderDto.adminId ?? order.adminId,
                  orderItemVariationId: createdOrderItemVariation.id,
                  itemOptionValueId: optionValue.itemOptionValueId,
                  isEnabled: true,
                },
              );

              orderSales.push({
                adminId: createOrderDto.adminId ?? order.adminId,
                name: `${itemEntity.name} - ${itemVariation.name} - ${foundItemOptionValue.name}`,
                orderId: order.id,
                itemId: orderItem.itemId,
                quantity: 1,
                price: foundItemOptionValue.price,
                itemVariationId: orderItemVariation.itemVariationId,
                itemOptionValueId: foundItemOptionValue.id,
                isSubscription: itemEntity.is_subscription,
                saleTypeId: SaleTypeEnum.ITEM_OPTION,
              });
            }

            orderCosts.push({
              adminId: createOrderDto.adminId ?? order.adminId,
              orderId: order.id,
              name: `${itemEntity.name} - ${itemVariation.name}`,
              quantity: orderItemVariation.quantity,
              cost: itemVariation.cost,
            });

            if (depthAgent) {
              for (const itemVariationProfit of itemVariation.itemVariationProfits) {
                const profitTargetLevel =
                  itemVariationProfit.profit_target_level;
                const profitDepthAgent = depthAgent[profitTargetLevel];
                const profitPrice = await this.itemService.calculateProfit(
                  itemVariationProfit.id,
                );
                if (profitDepthAgent) {
                  await queryRunner.manager.save(OrderProfit, {
                    adminId: createOrderDto.adminId ?? order.adminId,
                    itemVariationId: orderItemVariation.itemVariationId,
                    profitTargetLevel: profitTargetLevel,
                    orderId: order.id,
                    agentId: profitDepthAgent.id,
                    quantity: orderItemVariation.quantity,
                    profit: profitPrice,
                  });
                }
              }
            }
          }

          if (shippingMethodVariation) {
            const variationName = lastItemVariation
              ? (lastItemVariation as any).name
              : '';
            orderSales.push({
              adminId: createOrderDto.adminId ?? order.adminId,
              name: `${itemEntity.name} - ${variationName} - ${shippingMethodVariation.name}`,
              orderId: order.id,
              itemId: orderItem.itemId,
              quantity: 1,
              price: shippingMethodVariation.price,
              itemVariationId: null,
              itemOptionValueId: null,
              isSubscription: false,
              saleTypeId: SaleTypeEnum.SHIPPING_FEE,
            });
          }

          await queryRunner.manager.save(OrderSale, orderSales);
          await queryRunner.manager.save(OrderCost, orderCosts);
        }
      }

      if (createOrderDto.orderSales && createOrderDto.orderSales.length > 0) {
        for (const sale of createOrderDto.orderSales) {
          await queryRunner.manager.save(OrderSale, {
            adminId: createOrderDto.adminId ?? order.adminId,
            orderId: order.id,
            name: sale.name,
            price: sale.price,
            quantity: sale.quantity,
            itemId: sale.itemId ?? null,
            itemVariationId: sale.itemVariationId ?? null,
            itemOptionValueId: sale.itemOptionValueId ?? null,
            saleTypeId: sale.saleTypeId ?? 999,
            isSubscription: false,
          });
        }
      }

      if (createOrderDto.orderCosts && createOrderDto.orderCosts.length > 0) {
        for (const cost of createOrderDto.orderCosts) {
          await queryRunner.manager.save(OrderCost, {
            adminId: createOrderDto.adminId ?? order.adminId,
            orderId: order.id,
            name: cost.name,
            cost: cost.cost,
            quantity: cost.quantity,
          });
        }
      }

      if (
        createOrderDto.orderProfits &&
        createOrderDto.orderProfits.length > 0
      ) {
        for (const profit of createOrderDto.orderProfits) {
          await queryRunner.manager.save(OrderProfit, {
            adminId: createOrderDto.adminId ?? order.adminId,
            orderId: order.id,
            agentId: profit.agentId,
            profitTargetLevel: profit.profitTargetLevel,
            profit: profit.profit,
            quantity: profit.quantity,
            itemVariationId: profit.itemVariationId ?? null,
          });
        }
      }

      if (hasInstallmentAvailableItem) {
        await queryRunner.manager.update(Order, order.id, {
          statusTypeId: OrderStatusEnum.INSTALLMENT_OPEN,
          installmentCycleId: createOrderDto.installmentCycleId,
          paymentPrice: createOrderDto.totalPrice,
        });

        let paymentTerms;
        switch (createOrderDto.installmentCycleId) {
          case InstallmentCycleEnum.THREE_MONTH:
            paymentTerms = 3;
            break;
          case InstallmentCycleEnum.SIX_MONTH:
            paymentTerms = 6;
            break;
          case InstallmentCycleEnum.ONE_YEAR:
            paymentTerms = 12;
            break;
          default:
            throw new BadRequestException('Invalid installment cycle');
        }

        for (let i = 0; i < paymentTerms; i++) {
          await queryRunner.manager.save(OrderPayment, {
            adminId: createOrderDto.adminId ?? order.adminId,
            orderId: order.id,
            amount: createOrderDto.totalPrice,
            installmentNumber: i + 1,
            installmentAmount: createOrderDto.totalPrice / paymentTerms,
            installmentDueDate: new Date(
              new Date().setMonth(new Date().getMonth() + i + 1),
            ),
          });
        }
      }

      await queryRunner.manager.save(OrderLog, {
        adminId: order.adminId,
        orderId: order.id,
        logTypeId: OrderLogTypeEnum.SUCCESS,
        message: `[${orderLogTypeLabel(OrderLogTypeEnum.SUCCESS)}] Order created successfully`,
      });

      await queryRunner.commitTransaction();
      return this.findOne(order.id);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async getStripeSecretKey(adminId: number, pageId?: number): Promise<string> {
    const admin = await this.authService.findOneAdmin(adminId);
    let stripeSecretKey = admin.stripeSecretKey;

    if (pageId) {
      const page = await this.pageService.findPublishedPageVersion(pageId);
      console.log(page);
      stripeSecretKey = page.publishedPageVersion?.stripeSecretKey;
    }

    return stripeSecretKey;
  }

  async findOrderPaymentById(id: number): Promise<OrderPayment> {
    const orderPayment = await this.orderPaymentRepository.findOne({
      where: {
        id,
      },
      relations: ['order'],
    });
    if (!orderPayment) {
      throw new NotFoundException(`Order payment with ID ${id} not found`);
    }
    return orderPayment;
  }

  async findOrderPaymentByOrderId(orderId: number): Promise<OrderPayment[]> {
    const orderPayments = await this.orderPaymentRepository.find({
      where: {
        orderId,
      },
      relations: ['order'],
    });
    return orderPayments;
  }

  async updateOrderPayment(orderPayment: OrderPayment) {
    await this.orderPaymentRepository.update(orderPayment.id, orderPayment);
    return this.findOrderPaymentById(orderPayment.id);
  }

  async completePayment(
    orderPayment: OrderPayment,
    isMembershipEnd?: boolean,
    isInstallment?: boolean,
  ) {
    let installmentStatus;
    if (isInstallment) {
      installmentStatus = InstallmentStatusEnum.PAID;
    } else {
      installmentStatus = InstallmentStatusEnum.UNPAID;
    }

    await this.orderPaymentRepository.update(orderPayment.id, {
      stripePaymentIntentId: orderPayment.stripePaymentIntentId,
      paidAt: new Date(),
      installmentPaidStatus: installmentStatus,
    });

    if (isInstallment) {
      return this.findOne(orderPayment.orderId);
    }

    let isSubscriptionActive = orderPayment.order.isSubscription ? true : false;
    if (isMembershipEnd) {
      isSubscriptionActive = false;
    }

    const updateData = {
      statusTypeId: OrderStatusEnum.COMPLETED,
      paymentAt: new Date(),
      paymentPrice: orderPayment.amount,
      isSubscriptionActive: isSubscriptionActive,
    };

    await this.orderRepository.update(orderPayment.orderId, updateData);
    return this.findOne(orderPayment.orderId);
  }

  async getUserOrders(userId: number): Promise<Order[]> {
    const orders = await this.orderRepository
      .createQueryBuilder('order')
      .where('order.userId = :userId', { userId })
      .leftJoinAndSelect('order.page', 'page')
      .leftJoinAndSelect('order.orderSales', 'orderSales')
      .leftJoinAndSelect('order.orderItems', 'orderItems')
      .leftJoinAndSelect(
        'orderItems.orderItemVariations',
        'orderItemVariations',
      )
      .leftJoinAndSelect(
        'orderItemVariations.orderItemVariationItemOptionValues',
        'orderItemVariationItemOptionValues',
      )
      .leftJoinAndSelect(
        'orderItemVariationItemOptionValues.itemOptionValue',
        'itemOptionValue',
      )
      .leftJoinAndSelect('itemOptionValue.itemOption', 'itemOption')
      .leftJoinAndSelect(
        'orderItems.shippingMethodVariation',
        'shippingMethodVariation',
      )
      .leftJoinAndSelect(
        'shippingMethodVariation.shippingMethod',
        'shippingMethod',
      )
      .leftJoinAndSelect('orderItemVariations.itemVariation', 'itemVariation')
      .leftJoinAndSelect(
        'itemVariation.itemVariationItemAttributeValues',
        'itemVariationItemAttributeValues',
      )
      .leftJoinAndSelect(
        'itemVariationItemAttributeValues.itemAttributeValue',
        'itemAttributeValue',
      )
      .leftJoinAndSelect('itemAttributeValue.itemAttribute', 'itemAttribute')
      .leftJoinAndSelect(
        'itemVariation.itemVariationImages',
        'itemVariationImages',
      )
      .leftJoinAndSelect('itemVariationImages.file', 'file')
      .orderBy('order.createdAt', 'DESC')
      .getMany();

    return orders;
  }

  async findUserOrderById(id: number): Promise<Order> {
    const orders = await this.orderRepository
      .createQueryBuilder('order')
      .where('order.id = :id', { id })
      .leftJoinAndSelect('order.page', 'page')
      .leftJoinAndSelect('order.orderSales', 'orderSales')
      .leftJoinAndSelect('order.orderItems', 'orderItems')
      .leftJoinAndSelect('orderItems.item', 'item')
      .leftJoinAndSelect(
        'orderItems.orderItemVariations',
        'orderItemVariations',
      )
      .leftJoinAndSelect(
        'orderItemVariations.orderItemVariationItemOptionValues',
        'orderItemVariationItemOptionValues',
      )
      .leftJoinAndSelect(
        'orderItemVariationItemOptionValues.itemOptionValue',
        'itemOptionValue',
      )
      .leftJoinAndSelect('itemOptionValue.itemOption', 'itemOption')
      .leftJoinAndSelect(
        'orderItems.shippingMethodVariation',
        'shippingMethodVariation',
      )
      .leftJoinAndSelect(
        'shippingMethodVariation.shippingMethod',
        'shippingMethod',
      )
      .leftJoinAndSelect('orderItemVariations.itemVariation', 'itemVariation')
      .leftJoinAndSelect(
        'itemVariation.itemVariationItemAttributeValues',
        'itemVariationItemAttributeValues',
      )
      .leftJoinAndSelect(
        'itemVariationItemAttributeValues.itemAttributeValue',
        'itemAttributeValue',
      )
      .leftJoinAndSelect('itemAttributeValue.itemAttribute', 'itemAttribute')
      .leftJoinAndSelect('order.itemUserSubscribed', 'itemUserSubscribed')
      .getOne();

    if (!orders) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    return orders;
  }

  async getAdminOrders(options: OrderQueryDto): Promise<PaginateData<Order>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.orderRepository
      .createQueryBuilder('order')
      .where('order.adminId = :adminId', { adminId })
      .leftJoinAndSelect('order.orderItems', 'orderItems')
      .leftJoinAndSelect(
        'orderItems.orderItemVariations',
        'orderItemVariations',
      )
      .leftJoinAndSelect('orderItemVariations.itemVariation', 'itemVariation')
      .leftJoinAndSelect('itemVariation.item', 'item')
      .leftJoinAndSelect('item.itemVariations', 'itemVariations')
      .leftJoinAndSelect('order.orderSales', 'orderSales')
      .leftJoinAndSelect('order.user', 'user')
      .leftJoinAndSelect('order.page', 'page');

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`order.${field} LIKE :searchQuery${index}`, {
            [`searchQuery${index}`]: `%${searchQuery[index]}%`,
          });
        } else {
          queryBuilder.andWhere(`${field} LIKE :searchQuery${index}`, {
            [`searchQuery${index}`]: `%${searchQuery[index]}%`,
          });
        }
      });
    }

    if (orderBy.field) {
      queryBuilder.orderBy(`order.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('order.createdAt', 'DESC');
    }

    const [data, total] = await queryBuilder
      .skip(paginateOptions.limit * (paginateOptions.page - 1))
      .take(paginateOptions.limit)
      .getManyAndCount();

    const totalPages = Math.ceil(total / paginateOptions.limit);
    return {
      data,
      totalData: total,
      currentPage: paginateOptions.page,
      limit: paginateOptions.limit,
      totalPages,
    };
  }

  async findAdminOrderById(id: number): Promise<Order> {
    const orders = await this.orderRepository
      .createQueryBuilder('order')
      .where('order.id = :id', { id })
      .leftJoinAndSelect('order.page', 'page')
      .leftJoinAndSelect('order.orderSales', 'orderSales')
      .leftJoinAndSelect('order.orderItems', 'orderItems')
      .leftJoinAndSelect('orderItems.item', 'item')
      .leftJoinAndSelect(
        'orderItems.orderItemVariations',
        'orderItemVariations',
      )
      .leftJoinAndSelect(
        'orderItemVariations.orderItemVariationItemOptionValues',
        'orderItemVariationItemOptionValues',
      )
      .leftJoinAndSelect(
        'orderItemVariationItemOptionValues.itemOptionValue',
        'itemOptionValue',
      )
      .leftJoinAndSelect('itemOptionValue.itemOption', 'itemOption')
      .leftJoinAndSelect(
        'orderItems.shippingMethodVariation',
        'shippingMethodVariation',
      )
      .leftJoinAndSelect(
        'shippingMethodVariation.shippingMethod',
        'shippingMethod',
      )
      .leftJoinAndSelect('orderItemVariations.itemVariation', 'itemVariation')
      .leftJoinAndSelect(
        'itemVariation.itemVariationItemAttributeValues',
        'itemVariationItemAttributeValues',
      )
      .leftJoinAndSelect(
        'itemVariationItemAttributeValues.itemAttributeValue',
        'itemAttributeValue',
      )
      .leftJoinAndSelect('itemAttributeValue.itemAttribute', 'itemAttribute')
      .leftJoinAndSelect('order.user', 'user')
      .leftJoinAndSelect('order.orderPayments', 'orderPayments')
      .leftJoinAndSelect('order.orderCosts', 'orderCost')
      .leftJoinAndSelect('order.orderSales', 'orderSale')
      .leftJoinAndSelect('order.orderProfits', 'orderProfits')
      .leftJoinAndSelect('orderProfits.agent', 'agent')
      .leftJoinAndSelect(
        'order.agent',
        'agentData',
        'agentData.id = order.agentId',
      )
      .leftJoinAndSelect('order.orderLogs', 'orderLogs')
      .getOne();

    if (!orders) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    return orders;
  }

  async calculateNextPaymentDue(order: Order): Promise<Date> {
    if (order.isSubscription) {
      const billingCycle = order.getProductBilingCycle();
      const membershipCycle = order.getItemFixedTermMembershipCycle();
      const paymentAt = order.paymentAt
        ? order.paymentAt
        : order.orderPayments[0].paidAt;
      console.log('paymentAt', paymentAt);

      if (!billingCycle || !paymentAt) {
        return; // Cannot calculate without billing cycle or payment date
      }

      let nextPaymentDue: Date;

      switch (billingCycle) {
        case MembershipPeriodEnum.TWO_DAYS:
          nextPaymentDue = new Date(paymentAt);
          nextPaymentDue.setDate(nextPaymentDue.getDate() + 2);
          break;

        case MembershipPeriodEnum.MONTHLY:
          nextPaymentDue = new Date(paymentAt);
          nextPaymentDue.setMonth(nextPaymentDue.getMonth() + 1);
          break;

        case MembershipPeriodEnum.YEARLY:
          nextPaymentDue = new Date(paymentAt);
          nextPaymentDue.setFullYear(nextPaymentDue.getFullYear() + 1);
          break;

        case MembershipPeriodEnum.FIXED_TERM_MEMBERSHIP:
          nextPaymentDue = new Date(paymentAt);
          if (membershipCycle === MembershipCycleEnum.THREE_MONTH) {
            nextPaymentDue.setMonth(nextPaymentDue.getMonth() + 3);
          } else if (membershipCycle === MembershipCycleEnum.SIX_MONTH) {
            nextPaymentDue.setMonth(nextPaymentDue.getMonth() + 6);
          } else if (membershipCycle === MembershipCycleEnum.ONE_YEAR) {
            nextPaymentDue.setMonth(nextPaymentDue.getMonth() + 12);
          } else {
            nextPaymentDue.setMonth(nextPaymentDue.getMonth() + 3);
          }
          break;

        default:
          console.warn(`Unknown billing cycle: ${billingCycle}`);
          return;
      }
      console.log('nextPaymentDue', nextPaymentDue);

      // Update the order with the next payment due date
      if (nextPaymentDue) {
        order.nextPaymentDue = nextPaymentDue;
        order.statusTypeId = OrderStatusEnum.PAID;
        await this.orderRepository.save(order);
      }
    }
  }

  async findDuePayments(): Promise<Order[]> {
    const now = new Date();
    // Get date only as a string in YYYY-MM-DD format (UTC)
    const dateOnlyStr = now.toISOString().slice(0, 10);
    console.log('dateOnlyStr', dateOnlyStr);

    const orders = await this.orderRepository
      .createQueryBuilder('order')
      .where(`DATE(order.nextPaymentDue) <= :dateOnly`, {
        dateOnly: dateOnlyStr,
      })
      .andWhere('order.isSubscriptionActive = :isSubscriptionActive', {
        isSubscriptionActive: true,
      })
      .leftJoinAndSelect('order.orderPayments', 'orderPayments')
      .leftJoinAndSelect('order.orderSales', 'orderSales')
      .leftJoinAndSelect('order.orderCosts', 'orderCosts')
      .leftJoinAndSelect('order.orderProfits', 'orderProfits')
      .leftJoinAndSelect('order.orderItems', 'orderItems')
      .leftJoinAndSelect('orderItems.item', 'item')
      .leftJoinAndSelect(
        'orderItems.orderItemVariations',
        'orderItemVariations',
      )
      .leftJoinAndSelect(
        'orderItemVariations.orderItemVariationItemOptionValues',
        'orderItemVariationItemOptionValues',
      )
      .getMany();
    return orders;
  }

  async createNewRecurringOrder(order: Order): Promise<Order> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();

    const currentPaymentDue = order.nextPaymentDue;
    await this.orderRepository.update(order.id, {
      nextPaymentDue: null,
      isSubscriptionActive: false,
    });

    try {
      const {
        id: sourceOrderId,
        nextPaymentDue: currentPaymentDue,
        subscriptionParentOrder,
        isSubscriptionActive,
        createdAt,
        updatedAt,
        orderItems: orderItemsOld,
        orderSales: orderSalesOld,
        orderCosts: orderCostsOld,
        orderProfits: orderProfitsOld,
        orderPayments: orderPaymentsOld,
        orderLogs: orderLogsOld,
        ...orderData
      } = order;

      await queryRunner.startTransaction();
      const newOrder = await queryRunner.manager.save(Order, {
        ...orderData,
        nextPaymentDue: null,
        subscriptionParentOrderId: sourceOrderId,
        isSubscriptionActive: false,
      });

      for (const orderItem of orderItemsOld) {
        const {
          id: orderItemId,
          createdAt,
          updatedAt,
          ...orderItemData
        } = orderItem;
        const newOrderItem = await queryRunner.manager.save(OrderItem, {
          adminId: orderItemData.adminId,
          orderId: newOrder.id,
          itemId: orderItemData.itemId,
          shippingMethodVariationId: orderItemData.shippingMethodVariationId,
          itemStatusId: orderItemData.itemStatusId,
          isSubscription: orderItemData.isSubscription,
          isEnabled: orderItemData.isEnabled,
        });

        for (const orderItemVariation of orderItem.orderItemVariations) {
          const {
            id: orderItemVariationId,
            createdAt,
            updatedAt,
            ...orderItemVariationData
          } = orderItemVariation;
          console.log('orderItemVariationData', orderItemVariationData);
          const newOrderItemVariation = await queryRunner.manager.save(
            OrderItemVariation,
            {
              adminId: orderItemVariationData.adminId,
              orderItemId: newOrderItem.id,
              itemVariationId: orderItemVariationData.itemVariationId,
              quantity: orderItemVariationData.quantity,
              isEnabled: orderItemVariationData.isEnabled,
            },
          );

          for (const orderItemVariationItemOptionValue of orderItemVariation.orderItemVariationItemOptionValues) {
            const {
              id: orderItemVariationItemOptionValueId,
              createdAt,
              updatedAt,
              ...orderItemVariationItemOptionValueData
            } = orderItemVariationItemOptionValue;
            console.log(
              'orderItemVariationItemOptionValueData',
              orderItemVariationItemOptionValueData,
            );
            await queryRunner.manager.save(OrderItemVariationItemOptionValue, {
              adminId: orderItemVariationItemOptionValueData.adminId,
              itemOptionValueId:
                orderItemVariationItemOptionValueData.itemOptionValueId,
              isEnabled: orderItemVariationItemOptionValueData.isEnabled,
              orderItemVariationId: newOrderItemVariation.id,
            });
          }
        }
      }

      for (const orderSale of orderSalesOld) {
        const {
          id: orderSaleId,
          createdAt,
          updatedAt,
          ...orderSaleData
        } = orderSale;
        console.log('orderSaleData', orderSaleData);
        await queryRunner.manager.save(OrderSale, {
          adminId: orderSaleData.adminId,
          name: orderSaleData.name,
          orderId: newOrder.id,
          itemId: orderSaleData.itemId,
          quantity: orderSaleData.quantity,
          price: orderSaleData.price,
          itemVariationId: orderSaleData.itemVariationId,
          itemOptionValueId: orderSaleData.itemOptionValueId,
          isSubscription: orderSaleData.isSubscription,
          saleTypeId: orderSaleData.saleTypeId,
          isEnabled: orderSaleData.isEnabled,
        });
      }

      for (const orderCost of orderCostsOld) {
        const {
          id: orderCostId,
          createdAt,
          updatedAt,
          ...orderCostData
        } = orderCost;
        console.log('orderCostData', orderCostData);
        await queryRunner.manager.save(OrderCost, {
          adminId: orderCostData.adminId,
          name: orderCostData.name,
          orderId: newOrder.id,
          cost: orderCostData.cost,
          quantity: orderCostData.quantity,
          isEnabled: orderCostData.isEnabled,
        });
      }

      for (const orderProfit of orderProfitsOld) {
        const {
          id: orderProfitId,
          createdAt,
          updatedAt,
          ...orderProfitData
        } = orderProfit;
        console.log('orderProfitData', orderProfitData);
        const newOrderProfit = await queryRunner.manager.save(OrderProfit, {
          adminId: orderProfitData.adminId,
          itemVariationId: orderProfitData.itemVariationId,
          profitTargetLevel: orderProfitData.profitTargetLevel,
          orderId: newOrder.id,
          agentId: orderProfitData.agentId,
          quantity: orderProfitData.quantity,
          profit: orderProfitData.profit,
          isEnabled: orderProfitData.isEnabled,
        });
      }

      for (const orderPayment of orderPaymentsOld) {
        const {
          id: orderPaymentId,
          createdAt,
          updatedAt,
          ...orderPaymentData
        } = orderPayment;
        console.log('orderPaymentData', orderPaymentData);
        await queryRunner.manager.save(OrderPayment, {
          adminId: orderPaymentData.adminId,
          orderId: newOrder.id,
          stripeCustomerId: orderPaymentData.stripeCustomerId,
          stripePaymentMethodId: orderPaymentData.stripePaymentMethodId,
          amount: orderPaymentData.amount,
          isEnabled: orderPaymentData.isEnabled,
        });
      }

      await queryRunner.commitTransaction();

      this.createOrderLog(
        order.adminId,
        newOrder.id,
        OrderLogTypeEnum.SUCCESS,
        `[${orderLogTypeLabel(OrderLogTypeEnum.SUCCESS)}] New recurring order created successfully`,
      );
      return this.findOne(newOrder.id);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      await this.orderRepository.update(order.id, {
        nextPaymentDue: currentPaymentDue,
      });
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async attachSubscription(order: Order, orderPayment: OrderPayment) {
    const { isExist, data: subscription } =
      await this.itemService.checkExistSubscription(
        order.userId,
        order.orderItems[0].itemId,
      );

    const data: AttachSubscriptionDto = {
      userId: order.userId,
      itemId: order.orderItems[0].itemId,
      orderId: order.id,
      orderPaymentId: orderPayment.id,
      lastPaymentAt: orderPayment.paidAt,
      startDate: order.createdAt,
      endDate: order.nextPaymentDue,
      statusId: ItemSubscriptionStatusEnum.ACTIVE,
    };

    if (isExist) {
      data.id = subscription.id;
      await this.itemService.updateSubscription(data);
      return;
    }

    await this.createOrderLog(
      order.adminId,
      order.id,
      OrderLogTypeEnum.SUCCESS,
      `[${orderLogTypeLabel(OrderLogTypeEnum.SUCCESS)}] Subscription attached successfully`,
    );
    await this.itemService.attachSubscription(data);
  }

  async findDueInstallmentPayment(): Promise<OrderPayment[]> {
    const today = new Date();

    // Remove time portion, leave just the date
    const startOfToday = new Date(today.setUTCHours(0, 0, 0, 0));
    const endOfToday = new Date(today.setUTCHours(23, 59, 59, 999));
    const orderPayments = await this.orderPaymentRepository.find({
      where: {
        installmentDueDate: Between(startOfToday, endOfToday),
        installmentNumber: Not(IsNull()),
        installmentPaidStatus: Not(InstallmentStatusEnum.PAID),
      },
      relations: ['order'],
    });

    return orderPayments;
  }

  async markOrderAsFailed(orderPayment: OrderPayment, failReason?: string) {
    await this.orderRepository.update(orderPayment.orderId, {
      recurringPaymentStatusId: RecurringPaymentStatusEnum.FAILED_RECURRING,
      statusTypeId: OrderStatusEnum.PAYMENT_FAILED,
    });

    await this.orderPaymentRepository.update(orderPayment.id, {
      failReason: failReason,
    });

    await this.createOrderLog(
      orderPayment.adminId,
      orderPayment.orderId,
      OrderLogTypeEnum.ERROR,
      `[${orderLogTypeLabel(OrderLogTypeEnum.ERROR)}] Order failed, reason: ${failReason}`,
    );
  }

  async updateOrderStatus(orderId: number, statusId: OrderStatusEnum) {
    await this.orderRepository.update(orderId, {
      statusTypeId: statusId,
    });
    return {
      statusId,
    };
  }

  async updateOrderPaymentStatus(
    orderPaymentId: number,
    statusId: OrderStatusEnum,
  ) {
    const orderPayment = await this.orderPaymentRepository.findOne({
      where: { id: orderPaymentId },
    });
    if (!orderPayment) {
      throw new NotFoundException('Order payment not found');
    }
    await this.orderRepository.update(orderPayment.orderId, {
      statusTypeId: statusId,
    });
    return {
      statusId,
    };
  }

  async createOrderLog(
    adminId: number,
    orderId: number,
    logTypeId: OrderLogTypeEnum,
    message: string,
  ) {
    await this.orderLogRepository.save({
      adminId: adminId,
      orderId: orderId,
      logTypeId: logTypeId,
      message: message,
    });
  }

  async countTotalOrders(adminId: number) {
    const totalOrders = await this.orderRepository.count({
      where: { adminId: adminId },
    });
    return totalOrders;
  }

  async calculateGrossMerchandiseValue(adminId: number) {
    const grossMerchandiseValue = await this.orderRepository.sum(
      'paymentPrice',
      {
        adminId: adminId,
        statusTypeId: OrderStatusEnum.COMPLETED,
      },
    );
    return grossMerchandiseValue;
  }

  async calculateRepeatOrderRate(adminId: number) {
    // Get all unique customers with their order counts for completed orders
    const customerOrderCounts = await this.orderRepository
      .createQueryBuilder('order')
      .select('order.userId', 'userId')
      .addSelect('COUNT(order.id)', 'orderCount')
      .where('order.adminId = :adminId', { adminId })
      .andWhere('order.statusTypeId = :statusTypeId', {
        statusTypeId: OrderStatusEnum.COMPLETED,
      })
      .groupBy('order.userId')
      .getRawMany();

    // Calculate total unique customers
    const totalUniqueCustomers = customerOrderCounts.length;

    // If no customers, return 0
    if (totalUniqueCustomers === 0) {
      return 0;
    }

    // Count repeat customers (those with more than 1 order)
    const repeatCustomers = customerOrderCounts.filter(
      (customer) => parseInt(customer.orderCount) > 1,
    ).length;

    // Calculate repeat order rate as percentage
    const repeatOrderRate = (repeatCustomers / totalUniqueCustomers) * 100;

    return repeatOrderRate;
  }

  async getLastEventOrderLogs(adminId: number): Promise<OrderLog[]> {
    // Subquery to find the latest created_at and corresponding max id for each order_id
    // This ensures we get the most recent event per order, using id as tie-breaker
    const latestLogSubquery = this.orderLogRepository
      .createQueryBuilder('subLog')
      .select('subLog.orderId', 'orderId')
      .addSelect('MAX(subLog.createdAt)', 'maxCreatedAt')
      .where('subLog.adminId = :adminId', { adminId })
      .groupBy('subLog.orderId');

    // Subquery to get the max id for logs with the latest createdAt per order
    const latestIdSubquery = this.orderLogRepository
      .createQueryBuilder('subLog2')
      .select('subLog2.orderId', 'orderId')
      .addSelect('MAX(subLog2.id)', 'maxId')
      .innerJoin(
        `(${latestLogSubquery.getQuery()})`,
        'latestTime',
        'subLog2.orderId = latestTime.orderId AND subLog2.createdAt = latestTime.maxCreatedAt',
      )
      .where('subLog2.adminId = :adminId', { adminId })
      .groupBy('subLog2.orderId')
      .setParameters(latestLogSubquery.getParameters());

    // Main query to get the full log entries matching the latest events
    const lastEventLogs = await this.orderLogRepository
      .createQueryBuilder('orderLog')
      .innerJoin(
        `(${latestIdSubquery.getQuery()})`,
        'latest',
        'orderLog.id = latest.maxId',
      )
      .leftJoinAndSelect('orderLog.order', 'order')
      .where('orderLog.adminId = :adminId', { adminId })
      .setParameters(latestIdSubquery.getParameters())
      .orderBy('orderLog.orderId', 'DESC')
      .take(5)
      .getMany();

    return lastEventLogs;
  }

  async getAdminOrderStats(adminId: number) {
    const listOrders = await this.orderRepository.find({
      where: { adminId: adminId },
    });

    const totalOrders = listOrders.length;

    const totalOrderReceived = listOrders.filter(
      (order) => order.statusTypeId === OrderStatusEnum.PENDING,
    ).length;
    const totalOrderPaid = listOrders.filter(
      (order) => order.statusTypeId === OrderStatusEnum.PAID,
    ).length;
    const totalOrderShipped = listOrders.filter(
      (order) => order.statusTypeId === OrderStatusEnum.SHIPPED,
    ).length;
    const totalOrderCompleted = listOrders.filter(
      (order) => order.statusTypeId === OrderStatusEnum.COMPLETED,
    ).length;

    return {
      totalOrders,
      totalOrderReceived,
      totalOrderPaid,
      totalOrderShipped,
      totalOrderCompleted,
    };
  }

  async getPublicOrderDetail(id: number) {
    const queryBuilder = this.orderRepository
      .createQueryBuilder('order')
      .where('order.id = :id', { id })
      .leftJoinAndSelect('order.page', 'page')
      .leftJoinAndSelect('order.orderSales', 'orderSales')
      .leftJoinAndSelect('order.orderItems', 'orderItems')
      .leftJoinAndSelect('orderItems.item', 'item')
      .leftJoinAndSelect(
        'orderItems.orderItemVariations',
        'orderItemVariations',
      )
      .leftJoinAndSelect('orderItemVariations.itemVariation', 'itemVariation')
      .leftJoinAndSelect('itemVariation.item', 'item');

    const order = await queryBuilder.getOne();

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async inactiveSubscription(order: Order) {
    await this.orderRepository.update(order.id, {
      isSubscriptionActive: false,
    });

    const orderPaymentId = order.orderPayments[0].id;
    const itemId = order.orderItems[0].itemId;

    await this.itemService.cancelSubscription(order.id);
  }

  async findDueInDaysSubscription(): Promise<Order[]> {
    const now = new Date();
    // Calculate date 3 days from now
    const targetDate = new Date(now);
    targetDate.setDate(targetDate.getDate() + 1);
    // Get date only as a string in YYYY-MM-DD format (UTC)
    const targetDateStr = targetDate.toISOString().slice(0, 10);

    const orders = await this.orderRepository
      .createQueryBuilder('order')
      .where(`DATE(order.nextPaymentDue) = :targetDate`, {
        targetDate: targetDateStr,
      })
      .andWhere('order.isSubscriptionActive = :isSubscriptionActive', {
        isSubscriptionActive: true,
      })
      .andWhere('order.isSubscription = :isSubscription', {
        isSubscription: true,
      })
      .andWhere('order.nextPaymentDue IS NOT NULL')
      .leftJoinAndSelect('order.orderPayments', 'orderPayments')
      .leftJoinAndSelect('order.orderSales', 'orderSales')
      .leftJoinAndSelect('order.orderCosts', 'orderCosts')
      .leftJoinAndSelect('order.orderProfits', 'orderProfits')
      .leftJoinAndSelect('order.orderItems', 'orderItems')
      .leftJoinAndSelect('orderItems.item', 'item')
      .leftJoinAndSelect(
        'orderItems.orderItemVariations',
        'orderItemVariations',
      )
      .leftJoinAndSelect(
        'orderItemVariations.orderItemVariationItemOptionValues',
        'orderItemVariationItemOptionValues',
      )
      .leftJoinAndSelect('order.user', 'user')
      .getMany();
    return orders;
  }
}
