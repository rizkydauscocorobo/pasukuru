import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from '../../auth/entities/user.entity';
import { ListUserDTO } from './dto/list-user.dto';
import { PaginateData } from 'src/types/pagination';
import * as bcrypt from 'bcrypt';
import { MemberService } from '../member/member.service';
import { CreateMemberDto } from '../member/dto/create-member.dto';
import { MemberTypeStatus } from '../member/enums/member.enum';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private memberService: MemberService,
  ) {}

  async create(createUserDto: CreateUserDto, adminId: number): Promise<User> {
    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = this.userRepository.create({
      ...createUserDto,
      password: hashedPassword,
      adminId,
    });

    return this.userRepository.save(user);
  }

  async findAll(options: ListUserDTO): Promise<PaginateData<User>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.userRepository
      .createQueryBuilder('user')
      .where('user.adminId = :adminId', { adminId });

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`user.${field} LIKE :searchQuery${index}`, {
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
      queryBuilder.orderBy(`user.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('user.createdAt', 'DESC');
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

  async findOne(id: number, adminId: number): Promise<User> {
    const queryBuilder = this.userRepository
      .createQueryBuilder('user')
      .where('user.id = :id', { id })
      .andWhere('user.adminId = :adminId', { adminId })
      .leftJoinAndSelect('user.orders', 'orders')
      .leftJoinAndSelect('orders.orderItems', 'orderItems')
      .leftJoinAndSelect(
        'orderItems.orderItemVariations',
        'orderItemVariations',
      )
      .leftJoinAndSelect('orderItemVariations.itemVariation', 'itemVariation')
      .leftJoinAndSelect('orders.itemUserSubscribed', 'itemUserSubscribed')
      .leftJoinAndSelect('orderItems.item', 'item');

    const user = await queryBuilder.getOne();

    console.log(user.orders);

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  async update(
    id: number,
    updateUserDto: UpdateUserDto,
    adminId: number,
  ): Promise<User> {
    const user = await this.findOne(id, adminId);

    // Hash password if it's being updated
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    Object.assign(user, updateUserDto);
    return this.userRepository.save(user);
  }

  async remove(id: number, adminId: number): Promise<void> {
    const user = await this.findOne(id, adminId);
    await this.userRepository.softDelete(id);
  }

  async findByEmail(email: string, adminId: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { email, adminId, isEnabled: true },
    });

    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }

    return user;
  }

  async promote(userId: number, adminId: number): Promise<any> {
    const user = await this.findOne(userId, adminId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const memberData: CreateMemberDto = {
      statusTypeId: MemberTypeStatus.ACTIVE,
      email: user.email,
      password: user.password,
      avatarImageFileId: null,
      isMailNotifyEnabled: false,
      memo: '',
    };

    const member = await this.memberService.create(memberData, adminId);
    if (!member) {
      throw new InternalServerErrorException('Failed to create member');
    }

    return {
      ...user,
      member,
    };
  }

  async countNewUsersToday(adminId: number) {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    const users = await this.userRepository.count({
      where: { adminId: adminId, createdAt: Between(yesterday, today) },
    });
    return users;
  }

  async findOneByEmail(email: string, adminId: number): Promise<User> {
    return this.userRepository.findOne({
      where: { email, adminId },
    });
  }
}
