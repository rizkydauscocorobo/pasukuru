import { Module } from '@nestjs/common';
import { CategoryModule } from './category/category.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './category/entities/category.entity';
import { ShippingMethodModule } from './shipping-method/shipping-method.module';
import { ShippingMethod } from './shipping-method/entities/shipping-method.entity';
import { ShippingMethodVariation } from './shipping-method/entities/shipping-method-variation.entity';
import { ItemLabelModule } from './item-label/item-label.module';
import { ItemLabel } from './item-label/entities/item-label.entity';
import { OrderStatusModule } from './order-status/order-status.module';
import { PaymentMethodModule } from './payment-method/payment-method.module';
import { PrefectureTypeModule } from './prefecture-type/prefecture-type.module';
import { SaleTypeModule } from './sale-type/sale-type.module';
import { StripePaymentStatusModule } from './stripe-payment-status/stripe-payment-status.module';
import { UserModule } from './user/user.module';
import { User } from '../auth/entities/user.entity';
import { FileModule } from './file/file.module';
import { File } from './file/entities/file.entity';
import { MemberModule } from './member/member.module';
import { Member } from './member/entities/member.entity';
import { AgentModule } from './agent/agent.module';
import { Agent } from './agent/entities/agent.entity';
import { ItemModule } from './item/item.module';
import { DomainModule } from './domain/domain.module';
import { Domain } from './domain/entities/domain.entity';
import { UserGroupModule } from './user-group/user-group.module';
import { UserMailModule } from './user-mail/user-mail.module';
import { SettingModule } from './setting/setting.module';
import { PageModule } from './page/page.module';
import { Page } from './page/entities/page.entity';
import { PageItemVariationAccess } from './page/entities/page-item-variation-access.entity';
import { PageAccess } from './page/entities/page-access.entity';
import { AgentProfitModule } from './agent-profit/agent-profit.module';
import { MailDomainsModule } from './mail-domains/mail-domains.module';
import { DashboardModule } from './dashboard/dashboard.module';

import { AttributeModule } from './attribute/attribute.module';
import { Attribute } from './attribute/entities/attribute.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Category,
      ShippingMethod,
      ShippingMethodVariation,
      ItemLabel,
      User,
      File,
      Member,
      Agent,
      Domain,
      Page,
      PageItemVariationAccess,
      PageItemVariationAccess,
      PageAccess,
      Attribute,
    ]),
    CategoryModule,
    ShippingMethodModule,
    ItemLabelModule,
    OrderStatusModule,
    PaymentMethodModule,
    PrefectureTypeModule,
    SaleTypeModule,
    StripePaymentStatusModule,
    UserModule,
    FileModule,
    MemberModule,
    AgentModule,
    ItemModule,
    DomainModule,
    UserGroupModule,
    UserMailModule,
    SettingModule,
    PageModule,
    AgentProfitModule,
    MailDomainsModule,
    DashboardModule,
    AttributeModule,
  ],
})
export class MasterModule { }
