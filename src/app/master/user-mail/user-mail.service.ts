import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserMailDto } from './dto/create-user-mail.dto';
import { UpdateUserMailDto } from './dto/update-user-mail.dto';
import { UserMail } from './entities/user-mail.entity';
import { ListUserMailDto } from './dto/list-user-mail.dto';
import { PaginateData } from 'src/types/pagination';

@Injectable()
export class UserMailService {
  constructor(
    @InjectRepository(UserMail)
    private userMailRepository: Repository<UserMail>,
  ) {}

  async create(
    createUserMailDto: CreateUserMailDto,
    adminId: number,
  ): Promise<UserMail> {
    const entity = await this.userMailRepository.save({
      ...createUserMailDto,
      tempUserIdAll: Array.isArray(createUserMailDto.tempUserIdAll)
        ? createUserMailDto.tempUserIdAll.join(',')
        : (createUserMailDto.tempUserIdAll as unknown as string),
      adminId,
    });

    return this.userMailRepository.save(entity);
  }

  async findAll(options: ListUserMailDto): Promise<PaginateData<UserMail>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.userMailRepository
      .createQueryBuilder('userMail')
      .where('userMail.adminId = :adminId', { adminId });

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`userMail.${field} LIKE :searchQuery${index}`, {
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
      queryBuilder.orderBy(`userMail.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('userMail.created_at', 'DESC');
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

  async findOne(id: number, adminId: number): Promise<UserMail> {
    const entity = await this.userMailRepository.findOne({
      where: { id, adminId, isEnabled: true },
    });

    if (!entity) {
      throw new NotFoundException(`UserMail with ID ${id} not found`);
    }

    return entity;
  }

  async update(
    id: number,
    updateUserMailDto: UpdateUserMailDto,
    adminId: number,
  ): Promise<UserMail> {
    const entity = await this.findOne(id, adminId);

    const payload: Partial<UserMail> = { ...updateUserMailDto } as any;
    if (Array.isArray((updateUserMailDto as any).tempUserIdAll)) {
      (payload as any).tempUserIdAll = (
        updateUserMailDto as any
      ).tempUserIdAll.join(',');
    }

    Object.assign(entity, payload);
    return this.userMailRepository.save(entity);
  }

  async remove(id: number, adminId: number): Promise<void> {
    await this.findOne(id, adminId);
    await this.userMailRepository.softDelete(id);
  }
}
