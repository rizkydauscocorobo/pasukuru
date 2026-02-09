import {
  Controller,
  Get,
  Request,
  UseGuards,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Put,
  NotFoundException,
} from '@nestjs/common';
import { AgentProfitService } from './agent-profit.service';
import { ListAgentProfitDto } from './dto/list-agent-profit.dto';
import { AdminJwtAuthGuard } from 'src/app/auth/guards/admin-jwt-auth.guard';
import { IssueTransferPaymentDto } from './dto/issue-transfer-payment.dto';
import { IssueTransferPaymentBulkDto } from './dto/issue-transfer-payment-bulk.dto';

@Controller('api/v1/agent-profit')
export class AgentProfitController {
  constructor(private readonly agentProfitService: AgentProfitService) {}

  @Get()
  @UseGuards(AdminJwtAuthGuard)
  async findAll(@Request() req) {
    const {
      page,
      limit,
      searchFieldName,
      searchQuery,
      orderByField,
      orderByDirection,
      filterDate,
    } = req.query;
    let field = [];
    let query = [];
    if (searchFieldName && searchQuery) {
      field = searchFieldName.toString().split(',');
      query = searchQuery.toString().split(',');
    }

    const date = new Date(filterDate);
    date.setUTCHours(23, 59, 59, 999);
    const options: ListAgentProfitDto = {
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
      adminId: req.adminId,
      filterDate: date,
    };
    return this.agentProfitService.findAll(options);
  }

  @Post('/issue-transfer-payment')
  @UseGuards(AdminJwtAuthGuard)
  async issueTransferPayment(
    @Body() issueTransferPaymentDto: IssueTransferPaymentDto,
    @Request() req,
  ) {
    issueTransferPaymentDto.adminId = req.adminId;
    return this.agentProfitService.issueTransferPayment(
      issueTransferPaymentDto,
    );
  }

  @Post('/issue-transfer-payment/bulk')
  @UseGuards(AdminJwtAuthGuard)
  async issueTransferPaymentBulk(
    @Body() issueTransferPaymentBulkDto: IssueTransferPaymentBulkDto,
    @Request() req,
  ) {
    issueTransferPaymentBulkDto.adminId = req.adminId;
    return this.agentProfitService.issueTransferPaymentBulk(
      issueTransferPaymentBulkDto,
    );
  }

  @Get('/issue-transfer-payment/bulk/:jobId')
  @UseGuards(AdminJwtAuthGuard)
  async getIssueTransferPaymentBulkStatus(@Param('jobId') jobId: string) {
    return this.agentProfitService.getIssueTransferPaymentBulkStatus(jobId);
  }

  @Put('/mark-as-paid/:orderProfitId')
  @UseGuards(AdminJwtAuthGuard)
  async markAsPaid(
    @Param('orderProfitId', ParseIntPipe) orderProfitId: number,
    @Request() req,
    @Body()
    markAsPaidDto: { isPaid: boolean },
  ) {
    return this.agentProfitService.markAsPaid(
      orderProfitId,
      req.adminId,
      markAsPaidDto.isPaid,
    );
  }

  @Post('/mark-as-paid-all')
  @UseGuards(AdminJwtAuthGuard)
  async markAsPaidAll(
    @Request() req,
    @Body()
    markAsPaidAllDto: { isPaid: boolean; targetMonth: Date; agentId: number },
  ) {
    const orderProfits =
      await this.agentProfitService.findAllByAgentIdAndTargetMonth(
        markAsPaidAllDto.agentId,
        markAsPaidAllDto.targetMonth,
      );

    console.log(orderProfits);
    if (!orderProfits) {
      throw new NotFoundException(
        `Order profit with ID ${markAsPaidAllDto.agentId} not found`,
      );
    }
    for (const orderProfit of orderProfits) {
      orderProfit.isPayment = markAsPaidAllDto.isPaid;
      await this.agentProfitService.markAsPaid(
        orderProfit.id,
        req.adminId,
        markAsPaidAllDto.isPaid,
      );
    }
    return { message: 'Order profit marked as paid' };
  }

  @Get('/test-pdf')
  async testPdf() {
    return this.agentProfitService.testPdf();
  }

  @Post('/send-mail-statement/:agentProfitId')
  @UseGuards(AdminJwtAuthGuard)
  async sendMailStatement(
    @Param('agentProfitId', ParseIntPipe) agentProfitId: number,
    @Request() req,
  ) {
    return this.agentProfitService.sendMailStatement(
      agentProfitId,
      req.adminId,
    );
  }
}
