import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
  Req,
} from '@nestjs/common';
import { PaymentMethodType } from './interfaces/payment-method-interface';
import { PaymentMethodTypeEnum } from './enums/payment-method-enum';
import { PaymentMethodService } from './payment-method.service';
import { CreatePaymentMethodDto } from './dto/create-payment-method.dto';
import { UpdatePaymentMethodDto } from './dto/update-payment-method.dto';
import { PaymentMethodResponseDto } from './dto/payment-method-response.dto';
import { JwtAuthGuard } from 'src/app/auth/guards/jwt-auth.guard';
import { PaginateData } from 'src/types/pagination';
import { PaymentMethod } from './entities/payment-method.entity';

@Controller('api/v1/payment-method')
export class PaymentMethodController {
  constructor(private readonly paymentMethodService: PaymentMethodService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() createPaymentMethodDto: CreatePaymentMethodDto,
    @Req() req,
  ): Promise<PaymentMethodResponseDto> {
    createPaymentMethodDto.adminId = req.adminId;
    return await this.paymentMethodService.create(createPaymentMethodDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@Req() req): Promise<PaginateData<PaymentMethod>> {
    const adminId = req.adminId;
    return await this.paymentMethodService.findAll(adminId);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req,
  ): Promise<PaymentMethodResponseDto> {
    const adminId = req.adminId;
    return await this.paymentMethodService.findOne(id, adminId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePaymentMethodDto: UpdatePaymentMethodDto,
    @Req() req,
  ): Promise<PaymentMethodResponseDto> {
    const adminId = req.adminId;
    return await this.paymentMethodService.update(
      id,
      adminId,
      updatePaymentMethodDto,
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtAuthGuard)
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req,
  ): Promise<void> {
    const adminId = req.adminId;
    return await this.paymentMethodService.remove(id, adminId);
  }

  @Get('admin/payment')
  async adminPayment(@Req() req): Promise<PaymentMethod[]> {
    const adminId = req.adminId;
    return await this.paymentMethodService.adminPayment(adminId);
  }
}
