import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PaymentMethod } from './entities/payment-method.entity';
import { Repository } from 'typeorm';
import { CreatePaymentMethodDto } from './dto/create-payment-method.dto';
import { UpdatePaymentMethodDto } from './dto/update-payment-method.dto';
import { PaginateData } from 'src/types/pagination';

@Injectable()
export class PaymentMethodService {
  constructor(
    @InjectRepository(PaymentMethod)
    private readonly paymentMethodRepository: Repository<PaymentMethod>,
  ) {}

  async create(
    createPaymentMethodDto: CreatePaymentMethodDto,
  ): Promise<PaymentMethod> {
    const paymentMethod = this.paymentMethodRepository.create(
      createPaymentMethodDto,
    );
    return await this.paymentMethodRepository.save(paymentMethod);
  }

  async findAll(adminId: number): Promise<PaginateData<PaymentMethod>> {
    const [data, total] = await this.paymentMethodRepository.findAndCount({
      where: { adminId },
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      data,
      totalData: total,
      currentPage: 1,
      limit: 100,
      totalPages: 1,
    };
  }

  async findOne(id: number, adminId: number): Promise<PaymentMethod> {
    const paymentMethod = await this.paymentMethodRepository.findOne({
      where: { id, adminId },
    });

    if (!paymentMethod) {
      throw new NotFoundException(`Payment method with ID ${id} not found`);
    }

    return paymentMethod;
  }

  async update(
    id: number,
    adminId: number,
    updatePaymentMethodDto: UpdatePaymentMethodDto,
  ): Promise<PaymentMethod> {
    const paymentMethod = await this.findOne(id, adminId);

    Object.assign(paymentMethod, updatePaymentMethodDto);

    return await this.paymentMethodRepository.save(paymentMethod);
  }

  async remove(id: number, adminId: number): Promise<void> {
    const paymentMethod = await this.findOne(id, adminId);
    await this.paymentMethodRepository.remove(paymentMethod);
  }

  async adminPayment(adminId: number): Promise<PaymentMethod[]> {
    return await this.paymentMethodRepository.find({
      where: { adminId, isEnabled: true },
    });
  }
}
