import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderProfit } from 'src/app/order/entities/order-profit.entity';
import { Repository } from 'typeorm';
import { ListAgentProfitDto } from './dto/list-agent-profit.dto';
import { PdfService } from 'src/config/pdf/pdf.service';
import { IssueTransferPaymentDto } from './dto/issue-transfer-payment.dto';
import { IssueTransferPaymentBulkDto } from './dto/issue-transfer-payment-bulk.dto';
import { AgentService } from '../agent/agent.service';
import { AgentProfit } from './entities/agent-profit.entity';
import { AgentProfitPayload } from './interfaces/agent-profit.interface';
import { EmailService } from 'src/email/email.service';

@Injectable()
export class AgentProfitService {
  constructor(
    @InjectRepository(OrderProfit)
    private orderProfitRepository: Repository<OrderProfit>,
    @InjectRepository(AgentProfit)
    private agentProfitRepository: Repository<AgentProfit>,
    private pdfService: PdfService,
    private agentService: AgentService,
    private emailService: EmailService,
  ) {}

  private bulkJobs = new Map<
    string,
    {
      status: 'queued' | 'processing' | 'completed' | 'failed';
      total: number;
      processed: number;
      results: Array<{
        agentId: number;
        success: boolean;
        fileId?: number;
        error?: string;
      }>;
      createdAt: Date;
      updatedAt: Date;
    }
  >();

  async findAll(options: ListAgentProfitDto) {
    const { searchFieldName, searchQuery, orderBy, adminId, filterDate } =
      options;

    const targetMonth = new Date(filterDate).toISOString().split('T')[0];

    const queryBuilder = this.orderProfitRepository
      .createQueryBuilder('orderProfit')
      .where('orderProfit.adminId = :adminId', { adminId })
      .leftJoinAndSelect('orderProfit.agent', 'agent')
      .leftJoinAndSelect(
        'agent.agentProfits',
        'agentProfits',
        'agentProfits.targetMonth = :targetMonth',
        { targetMonth },
      )
      .leftJoinAndSelect('orderProfit.order', 'order')
      .leftJoinAndSelect('order.page', 'page')
      .leftJoinAndSelect('order.user', 'user')
      .leftJoinAndSelect('orderProfit.itemVariation', 'itemVariation')
      .leftJoinAndSelect('itemVariation.item', 'item');

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(
            `orderProfit.${field} LIKE :searchQuery${index}`,
            {
              [`searchQuery${index}`]: `%${searchQuery[index]}%`,
            },
          );
        } else {
          queryBuilder.andWhere(`${field} LIKE :searchQuery${index}`, {
            [`searchQuery${index}`]: `%${searchQuery[index]}%`,
          });
        }
      });
    }

    if (filterDate) {
      // Only show profits for orders that have been paid
      queryBuilder.andWhere('order.paymentAt IS NOT NULL');
      queryBuilder.andWhere('MONTH(order.createdAt) = :month', {
        month: new Date(filterDate).getMonth() + 1, // getMonth() returns 0-11, MONTH() expects 1-12
      });
      queryBuilder.andWhere('YEAR(order.createdAt) = :year', {
        year: new Date(filterDate).getFullYear(),
      });
    }

    if (orderBy.field) {
      queryBuilder.orderBy(`orderProfit.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('orderProfit.createdAt', 'DESC');
    }

    const orderProfits = await queryBuilder.getMany();
    const agentsObject = {};

    for (const orderProfit of orderProfits) {
      if (!agentsObject[orderProfit.agentId]) {
        agentsObject[orderProfit.agentId] = {
          data: orderProfit.agent,
          totalProfit: 0,
          orderProfits: [],
          isPayment: true,
        };
      }

      // Add orderProfit to the agent's list
      agentsObject[orderProfit.agentId].orderProfits.push(orderProfit);
      agentsObject[orderProfit.agentId].totalProfit +=
        orderProfit.getTotalProfit();

      // Update isPayment flag
      if (!orderProfit.isPayment) {
        agentsObject[orderProfit.agentId].isPayment = false;
      }
    }

    // Convert object to array, filtering out undefined values
    const agents = Object.values(agentsObject);

    return agents;
  }

  async findAllByAgentIdAndTargetMonth(agentId: number, targetMonth: Date) {
    const orderProfits = await this.orderProfitRepository
      .createQueryBuilder('orderProfit')
      .leftJoinAndSelect('orderProfit.order', 'order')
      .where('orderProfit.agentId = :agentId', { agentId })
      .andWhere('order.paymentAt IS NOT NULL')
      .andWhere('MONTH(order.createdAt) = :month', {
        month: new Date(targetMonth).getMonth() + 1, // getMonth() returns 0-11, MONTH() expects 1-12
      })
      .andWhere('YEAR(order.createdAt) = :year', {
        year: new Date(targetMonth).getFullYear(),
      })
      .getMany();
    return orderProfits;
  }

  async findAgentProfitByAgentIdAndTargetMonth(
    agentId: number,
    targetMonth: Date,
  ) {
    return await this.agentProfitRepository.findOne({
      where: { agentId, targetMonth },
    });
  }

  async issueTransferPayment(issueTransferPaymentDto: IssueTransferPaymentDto) {
    const { transferDate, agentId } = issueTransferPaymentDto;
    const agent = await this.agentService.findOne(
      agentId,
      issueTransferPaymentDto.adminId,
    );
    if (!agent) {
      throw new NotFoundException(`Agent with ID ${agentId} not found`);
    }

    const orderProfits = await this.orderProfitRepository
      .createQueryBuilder('orderProfit')
      .where('orderProfit.agentId = :agentId', { agentId })
      .leftJoinAndSelect('orderProfit.order', 'order')
      .leftJoinAndSelect('orderProfit.itemVariation', 'itemVariation')
      .leftJoinAndSelect('itemVariation.item', 'item')
      .leftJoinAndSelect('order.user', 'user')
      .andWhere('order.paymentAt IS NOT NULL')
      .andWhere('MONTH(order.createdAt) = :month', {
        month: new Date(transferDate).getMonth() + 1, // getMonth() returns 0-11, MONTH() expects 1-12
      })
      .andWhere('YEAR(order.createdAt) = :year', {
        year: new Date(transferDate).getFullYear(),
      })
      .getMany();

    let sumProfit = 0;
    for (const orderProfit of orderProfits) {
      console.log(orderProfit.getTotalProfit());
      sumProfit += orderProfit.getTotalProfit();
    }

    const { fileData } = await this.pdfService.generateAgentProfitPDFStatement(
      orderProfits,
      agent,
      issueTransferPaymentDto,
      sumProfit,
    );

    const agentProfitData: AgentProfitPayload = {
      adminId: issueTransferPaymentDto.adminId,
      agentId,
      orderProfit: sumProfit,
      targetMonth: issueTransferPaymentDto.targetMonth,
      transferDate: issueTransferPaymentDto.transferDate,
      fileId: fileData.id,
      remark: issueTransferPaymentDto.remark,
    };

    let agentProfit = await this.findAgentProfitByAgentIdAndTargetMonth(
      agentId,
      issueTransferPaymentDto.targetMonth,
    );
    if (!agentProfit) {
      agentProfit = await this.agentProfitRepository.save(agentProfitData);
    } else {
      agentProfitData.id = agentProfit.id;
      await this.agentProfitRepository.update(agentProfit.id, agentProfitData);
    }
    return fileData;
  }

  async issueTransferPaymentBulk(
    issueTransferPaymentBulkDto: IssueTransferPaymentBulkDto,
  ) {
    const jobId = `${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2)}`;
    this.bulkJobs.set(jobId, {
      status: 'queued',
      total: issueTransferPaymentBulkDto.agentIds.length,
      processed: 0,
      results: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    setImmediate(() => this.processBulkJob(jobId, issueTransferPaymentBulkDto));
    return {
      jobId,
      message: 'Bulk job queued successfully',
    };
  }

  async getIssueTransferPaymentBulkStatus(jobId: string) {
    const job = this.bulkJobs.get(jobId);
    if (!job) {
      throw new NotFoundException(`Bulk job with ID ${jobId} not found`);
    }
    return job;
  }

  private async processBulkJob(
    jobId: string,
    issueTransferPaymentBulkDto: IssueTransferPaymentBulkDto,
  ) {
    const job = this.bulkJobs.get(jobId);
    if (!job) {
      return;
    }
    job.status = 'processing';
    job.updatedAt = new Date();
    for (const agentId of issueTransferPaymentBulkDto.agentIds) {
      try {
        const singleDto: IssueTransferPaymentDto = {
          transferDate: issueTransferPaymentBulkDto.transferDate,
          targetMonth: issueTransferPaymentBulkDto.targetMonth,
          agentId,
          adminId: issueTransferPaymentBulkDto.adminId,
        };
        const fileData = await this.issueTransferPayment(singleDto);
        job.results.push({ agentId, success: true, fileId: fileData.id });
      } catch (error) {
        job.results.push({
          agentId,
          success: false,
          error: error?.message || 'Unknown error',
        });
      }
      job.processed += 1;
      job.updatedAt = new Date();
    }
    job.status = 'completed';
    job.updatedAt = new Date();
    this.bulkJobs.set(jobId, job);
  }

  async markAsPaid(orderProfitId: number, adminId: number, isPaid: boolean) {
    const orderProfit = await this.orderProfitRepository.findOne({
      where: { id: orderProfitId, adminId },
    });
    if (!orderProfit) {
      throw new NotFoundException(
        `Order profit with ID ${orderProfitId} not found`,
      );
    }
    orderProfit.isPayment = isPaid;
    await this.orderProfitRepository.save(orderProfit);
    return { message: 'Order profit marked as paid' };
  }

  async testPdf() {
    return this.pdfService.generateTestPDF();
  }

  async sendMailStatement(agentProfitId: number, adminId: number) {
    try {
      const agentProfit = await this.agentProfitRepository.findOne({
        where: { id: agentProfitId, adminId },
        relations: ['agent'],
      });
      if (!agentProfit) {
        throw new NotFoundException(
          `Agent profit with ID ${agentProfitId} not found`,
        );
      }
      const sendEmail = await this.emailService.sendMailStatement(agentProfit);
      if (!sendEmail) {
        throw new Error('Failed to send email');
      }
      agentProfit.mailSendOn = new Date();
      await this.agentProfitRepository.save(agentProfit);
      return { message: 'Mail statement sent' };
    } catch (error) {
      console.error(error);
      throw new Error('Failed to send email');
    }
  }
}
