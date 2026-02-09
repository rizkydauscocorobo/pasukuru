import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as handlebars from 'handlebars';
import * as fs from 'fs';
import * as path from 'path';
import { ISendMailOptions, MailerService } from '@nestjs-modules/mailer';
import { Agent } from 'src/app/master/agent/entities/agent.entity';
import { Admin } from 'src/app/auth/entities/admin.entity';
import { AgentProfit } from 'src/app/master/agent-profit/entities/agent-profit.entity';
import { FileService } from 'src/app/master/file/file.service';
import { Order } from 'src/app/order/entities/order.entity';

export interface EmailOptions {
  to: string | string[];
  subject: string;
  template?: string;
  context?: any;
  html?: string;
  text?: string;
  attachments?: any[];
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(
    private configService: ConfigService,
    private mailerService: MailerService,
    private fileService: FileService,
  ) {
    // Helpers for templates
    handlebars.registerHelper('formatYen', (value: any) => {
      const num = Number(value ?? 0);
      return `¥${num.toLocaleString('ja-JP')}`;
    });
    handlebars.registerHelper('subtotal', (price: any, quantity: any) => {
      const p = Number(price ?? 0);
      const q = Number(quantity ?? 0);
      return p * q;
    });
    handlebars.registerHelper('formatDate', (date: any) => {
      if (!date) return '';
      const d = new Date(date);
      const year = d.getFullYear();
      const month = d.getMonth() + 1;
      const day = d.getDate();
      return `${year}年${month}月${day}日`;
    });
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      const { to, subject, template, context, html, text, attachments } =
        options;

      let emailHtml = html;
      let emailText = text;

      // If template is provided, compile it with context
      if (template) {
        const templateResult = await this.compileTemplate(
          template,
          context || {},
        );
        emailHtml = templateResult.html;
        emailText = templateResult.text;
      }

      const mailOptions: ISendMailOptions = {
        from: this.configService.get<string>(
          'SMTP_FROM',
          this.configService.get<string>('SMTP_USER'),
        ),
        to: Array.isArray(to) ? to.join(', ') : to,
        subject,
        html: emailHtml,
        text: emailText,
        attachments,
      };

      const result = await this.mailerService.sendMail(mailOptions);
      this.logger.log(
        `Email sent successfully to ${to}. Message ID: ${result.messageId}`,
      );
      return true;
    } catch (error) {
      this.logger.error('Failed to send email:', error);
      return false;
    }
  }

  private async compileTemplate(
    templateName: string,
    context: any,
  ): Promise<{ html: string; text: string }> {
    try {
      const templatePath = path.join(
        __dirname,
        'template',
        `${templateName}.hbs`,
      );
      const templateSource = fs.readFileSync(templatePath, 'utf8');
      const template = handlebars.compile(templateSource);
      const html = template(context);

      // Create a simple text version by stripping HTML tags
      const text = html
        .replace(/<[^>]*>/g, '')
        .replace(/\s+/g, ' ')
        .trim();

      return { html, text };
    } catch (error) {
      this.logger.error(`Failed to compile template ${templateName}:`, error);
      throw new Error(`Template compilation failed: ${templateName}`);
    }
  }

  // Convenience methods for common email types
  async sendWelcomeEmail(to: string, registerUrl: string): Promise<boolean> {
    return this.sendEmail({
      to,
      subject: 'Welcome to Passukuru!',
      template: 'welcome',
      context: { registerUrl },
    });
  }

  async sendNotificationEmail(
    to: string,
    notificationData: { agent: Agent; admin: Admin },
  ): Promise<boolean> {
    return this.sendEmail({
      to,
      subject: `【Notification from ${notificationData.admin.businessName}】Agent Registration Completed`,
      template: 'notification',
      context: notificationData,
    });
  }

  // Method to send plain HTML/text emails without templates
  async sendPlainEmail(
    to: string | string[],
    subject: string,
    html: string,
    text?: string,
  ): Promise<boolean> {
    return this.sendEmail({
      to,
      subject,
      html,
      text,
    });
  }

  async sendMailStatement(agentProfit: AgentProfit) {
    const fileId = agentProfit.fileId;
    const fileData = await this.fileService.findOne(fileId);
    if (!fileData) {
      throw new NotFoundException('File not found');
    }
    const fileBuffer = fs.readFileSync(fileData.path);
    const extension = path.extname(fileData.path);
    const contentType = this.fileService.getMimeTypeFromExtension(extension);
    const month = agentProfit.targetMonth
      ? new Date(agentProfit.targetMonth).getMonth() + 1
      : undefined;
    const transferDateStr = agentProfit.transferDate
      ? `${new Date(agentProfit.transferDate).getFullYear()}年${
          new Date(agentProfit.transferDate).getMonth() + 1
        }月${new Date(agentProfit.transferDate).getDate()}日`
      : '';
    const profitFormatted = (agentProfit.profit ?? 0).toLocaleString('ja-JP');
    const agentName = agentProfit.agent?.name ?? '';
    const managerName = agentProfit.agent?.managerName ?? '';
    const adminEmail =
      agentProfit.agent?.admin?.email ||
      this.configService.get<string>(
        'SMTP_FROM',
        this.configService.get<string>('SMTP_USER'),
      );

    const templateResult = await this.compileTemplate('statement_mail', {
      agentProfit,
      month,
      transferDateStr,
      profitFormatted,
      agentName,
      managerName,
      adminEmail,
    });
    const html = templateResult.html;
    const text = templateResult.text;
    return this.sendEmail({
      to: agentProfit.agent.email,
      subject: `${new Date(agentProfit.targetMonth).getFullYear()}年${new Date(agentProfit.targetMonth).getMonth() + 1}月の獲得報酬についてのお知らせ`,
      html,
      text,
      context: {
        agentProfit,
        month,
        transferDateStr,
        profitFormatted,
        agentName,
        managerName,
        adminEmail,
      },
      attachments: [
        {
          filename: fileData.name,
          content: fileBuffer,
          contentType,
        },
      ],
    });
  }

  async sendOrderCreatedEmail(to: string, order: Order) {
    console.log('to', to);
    const templateResult = await this.compileTemplate('order_created_mail', {
      order,
    });

    const html = templateResult.html;
    const text = templateResult.text;
    return this.sendEmail({
      to,
      subject: '【Passukuru】注文が作成されました',
      html,
      text,
      context: {
        order,
      },
    });
  }

  async sendOrderPaidEmail(to: string, order: Order) {
    const templateResult = await this.compileTemplate('order_paid_mail', {
      order,
    });
    const html = templateResult.html;
    const text = templateResult.text;
    return this.sendEmail({
      to,
      subject: '【Passukuru】お支払いが完了しました',
      html,
      text,
      context: {
        order,
      },
    });
  }

  async sendSubscriptionAttachedEmail(to: string, order: Order) {
    const templateResult = await this.compileTemplate('subscription_attached', {
      order,
    });
    const html = templateResult.html;
    const text = templateResult.text;
    return this.sendEmail({
      to,
      subject: '【Passukuru】サブスクリプションが付与されました',
      context: {
        order,
      },
      html,
      text,
    });
  }

  async sendReminderSubscriptionEmail(to: string, order: Order) {
    const templateResult = await this.compileTemplate('subscription_reminder', {
      order,
    });
    const html = templateResult.html;
    const text = templateResult.text;
    return this.sendEmail({
      to,
      subject: '【Passukuru】サブスクリプション支払い期限のお知らせ',
      context: {
        order,
      },
      html,
      text,
    });
  }
}
