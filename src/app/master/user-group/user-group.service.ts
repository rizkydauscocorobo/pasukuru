import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateUserGroupDto } from './dto/create-user-group.dto';
import { UpdateUserGroupDto } from './dto/update-user-group.dto';
import { UserGroup } from './entities/user-group.entity';
import { PaginateData } from 'src/types/pagination';
import { UsersGroupGroups } from './entities/users-group-groups.entity';

@Injectable()
export class UserGroupService {
  constructor(
    @InjectRepository(UserGroup)
    private userGroupRepository: Repository<UserGroup>,
    @InjectRepository(UsersGroupGroups)
    private userGroupGroupsRepository: Repository<UsersGroupGroups>,
  ) {}

  async create(createUserGroupDto: CreateUserGroupDto, adminId: number) {
    const entity = this.userGroupRepository.create({
      ...createUserGroupDto,
      adminId,
    });

    const savedGroup = await this.userGroupRepository.save(entity);

    for (const group of createUserGroupDto.users) {
      await this.userGroupGroupsRepository.save({
        groupUserId: savedGroup.id,
        userId: group.userId,
        adminId,
      });
    }
    return savedGroup;
  }

  async findAll(options: any): Promise<PaginateData<UserGroup>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const qb = this.userGroupRepository
      .createQueryBuilder('group')
      .where('group.adminId = :adminId', { adminId });

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field: string, index: number) => {
        const fieldArr = field.split('.');
        if (fieldArr.length === 1) {
          qb.andWhere(`group.${field} LIKE :q${index}`, {
            [`q${index}`]: `%${searchQuery[index]}%`,
          });
        } else {
          qb.andWhere(`${field} LIKE :q${index}`, {
            [`q${index}`]: `%${searchQuery[index]}%`,
          });
        }
      });
    }

    if (orderBy.field) {
      qb.orderBy(`group.${orderBy.field}`, orderBy.direction);
    } else {
      qb.orderBy('group.created_at', 'DESC');
    }

    const [data, total] = await qb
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

  async findOne(id: number, adminId: number) {
    const found = await this.userGroupRepository.findOne({
      where: { id, adminId, isEnabled: true },
      relations: ['users'],
    });
    if (!found) throw new NotFoundException('User group not found');
    return found;
  }

  async update(
    id: number,
    updateUserGroupDto: UpdateUserGroupDto,
    adminId: number,
  ) {
    const {
      users = [],
      deletedUserIds = [],
      ...groupFields
    } = updateUserGroupDto as any;

    await this.userGroupRepository.save({
      id,
      ...groupFields,
      adminId,
    });

    if (users && users.length > 0) {
      for (const group of users) {
        await this.userGroupGroupsRepository.save({
          id: group.id,
          groupUserId: id,
          userId: group.userId,
          adminId,
        });
      }
    }

    if (deletedUserIds && deletedUserIds.length > 0) {
      await this.userGroupGroupsRepository.delete({
        userId: In(deletedUserIds),
        groupUserId: id,
        adminId,
      });
    }

    return this.findOne(id, adminId);
  }

  async remove(id: number, adminId: number) {
    const found = await this.findOne(id, adminId);
    await this.userGroupRepository.softDelete(found.id);
    await this.userGroupGroupsRepository.delete({
      groupUserId: id,
      adminId,
    });
    return true;
  }
}
