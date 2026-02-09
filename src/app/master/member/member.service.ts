import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { Member } from './entities/member.entity';
import { ListMemberDto } from './dto/list-member.dto';
import { PaginateData } from 'src/types/pagination';
import { FileService } from '../file/file.service';
import * as bcrypt from 'bcrypt';
import { AgentService } from '../agent/agent.service';
import { CreateAgentDto } from '../agent/dto/create-agent.dto';
import { InternalServerErrorException } from '@nestjs/common';

@Injectable()
export class MemberService {
  constructor(
    @InjectRepository(Member)
    private memberRepository: Repository<Member>,
    private fileService: FileService,
    private agentService: AgentService,
  ) {}

  async create(
    createMemberDto: CreateMemberDto,
    adminId: number,
    avatarFile?: Express.Multer.File,
  ): Promise<Member> {
    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(createMemberDto.password, 10);

    let avatarImageFileId = createMemberDto.avatarImageFileId;

    // Handle file upload if provided
    if (avatarFile) {
      const uploadedFile = await this.fileService.create(avatarFile, adminId);
      avatarImageFileId = uploadedFile.id;
    }

    const member = this.memberRepository.create({
      ...createMemberDto,
      password: hashedPassword,
      avatarImageFileId,
      adminId,
    });

    return this.memberRepository.save(member);
  }

  async findAll(options: ListMemberDto): Promise<PaginateData<Member>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.memberRepository
      .createQueryBuilder('member')
      .leftJoinAndSelect('member.avatarImageFile', 'avatarImageFile')
      .where('member.adminId = :adminId', { adminId });

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`member.${field} LIKE :searchQuery${index}`, {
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
      queryBuilder.orderBy(`member.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('member.createdAt', 'DESC');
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

  async findOne(id: number, adminId: number): Promise<Member> {
    const member = await this.memberRepository.findOne({
      where: { id, adminId, isEnabled: true },
      relations: ['avatarImageFile'],
    });

    if (!member) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }

    return member;
  }

  async update(
    id: number,
    updateMemberDto: UpdateMemberDto,
    adminId: number,
    avatarFile?: Express.Multer.File,
  ): Promise<Member> {
    const member = await this.findOne(id, adminId);

    // Hash password if it's being updated
    if (updateMemberDto.password) {
      updateMemberDto.password = await bcrypt.hash(
        updateMemberDto.password,
        10,
      );
    }

    // Handle file upload if provided
    if (avatarFile) {
      const uploadedFile = await this.fileService.create(avatarFile, adminId);
      updateMemberDto.avatarImageFileId = uploadedFile.id;
    }

    Object.assign(member, updateMemberDto);
    return this.memberRepository.save(member);
  }

  async remove(id: number, adminId: number): Promise<void> {
    const member = await this.findOne(id, adminId);
    await this.memberRepository.softDelete(id);
  }

  async findByEmail(email: string, adminId: number): Promise<Member> {
    const member = await this.memberRepository.findOne({
      where: { email, adminId, isEnabled: true },
      relations: ['avatarImageFile'],
    });

    if (!member) {
      throw new NotFoundException(`Member with email ${email} not found`);
    }

    return member;
  }

  async promote(memberId: number, adminId: number): Promise<any> {
    const member = await this.findOne(memberId, adminId);
    if (!member) {
      throw new NotFoundException(`Member with ID ${memberId} not found`);
    }

    const agentData: CreateAgentDto = {
      name: member.email,
      email: member.email,
      password: member.password,
      memberId: member.id,
      parentAgentId: null,
      depthNumber: 1,
      avatarImageFileId: member.avatarImageFileId,
      managerName: '',
      bankName: '',
      bankBranchName: '',
      bankType: '',
      bankNumber: '',
    };
    const agent = await this.agentService.create(agentData, adminId);
    if (!agent) {
      throw new InternalServerErrorException('Failed to create agent');
    }
    return {
      ...member,
      agent,
    };
  }
}
