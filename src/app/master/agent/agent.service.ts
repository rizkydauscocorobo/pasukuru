import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAgentDto } from './dto/create-agent.dto';
import { RegisterAgentDto } from './dto/register-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { Agent } from './entities/agent.entity';
import { PaginateData } from 'src/types/pagination';
import { ListAgentDto } from './dto/list-agent.dto';
import { EmailService } from 'src/email/email.service';
import { DomainService } from '../domain/domain.service';
import { AuthService } from 'src/app/auth/auth.service';

@Injectable()
export class AgentService {
  constructor(
    @InjectRepository(Agent)
    private agentRepository: Repository<Agent>,
    private emailService: EmailService,
    private domainService: DomainService,
    private authService: AuthService,
  ) {}

  async create(
    createAgentDto: CreateAgentDto,
    adminId: number,
  ): Promise<Agent> {
    const uid = Array.from({ length: 10 }, () => {
      const chars =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      return chars.charAt(Math.floor(Math.random() * chars.length));
    }).join('');
    createAgentDto.depthNumber = 1;

    const parentAgentId = createAgentDto.parentAgentId;
    if (parentAgentId) {
      const parentAgent = await this.agentRepository.findOne({
        where: { id: parentAgentId, adminId, isEnabled: true },
      });
      if (!parentAgent) {
        throw new NotFoundException(
          `Parent agent with ID ${parentAgentId} not found`,
        );
      }
      createAgentDto.parentAgentId = parentAgent.id;
      createAgentDto.depthNumber = parentAgent.depthNumber + 1;
    }
    const agent = await this.agentRepository.save({
      ...createAgentDto,
      adminId,
      uid,
    });
    return agent;
  }

  async findAll(options: ListAgentDto): Promise<PaginateData<Agent>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.agentRepository
      .createQueryBuilder('agent')
      .where('agent.adminId = :adminId', { adminId })
      .andWhere('agent.isEnabled = :isEnabled', { isEnabled: true });

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`agent.${field} LIKE :searchQuery${index}`, {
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
      queryBuilder.orderBy(`agent.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('agent.created_at', 'DESC');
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

  async findOne(id: number, adminId: number): Promise<Agent> {
    const agent = await this.agentRepository.findOne({
      where: { id, adminId, isEnabled: true },
      relations: ['agents', 'parentAgent', 'admin'],
    });
    if (!agent) {
      throw new NotFoundException(`Agent with ID ${id} not found`);
    }
    return agent;
  }

  async findOneByAgentId(agentId: number): Promise<Agent> {
    const agent = await this.agentRepository.findOne({
      where: { id: agentId, isEnabled: true },
    });
    if (!agent) {
      throw new NotFoundException(`Agent with ID ${agentId} not found`);
    }
    return agent;
  }

  async update(
    id: number,
    updateAgentDto: UpdateAgentDto,
    adminId: number,
  ): Promise<Agent> {
    await this.findOne(id, adminId);
    console.log(updateAgentDto);
    return this.agentRepository.save({
      ...updateAgentDto,
      parentAgentId: updateAgentDto.parentAgentId,
    });
  }

  async remove(id: number, adminId: number): Promise<void> {
    await this.findOne(id, adminId);
    await this.agentRepository.softDelete(id);
  }

  async registerPublic(data: RegisterAgentDto, request?: any): Promise<Agent> {
    const uid = Array.from({ length: 10 }, () => {
      const chars =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      return chars.charAt(Math.floor(Math.random() * chars.length));
    }).join('');

    let adminId = null;
    if (request) {
      const requestDomain =
        this.domainService.extractDomainFromRequest(request);
      adminId = await this.domainService.getAdminIdByDomain(requestDomain);
    }

    if (adminId === null) {
      adminId = 1;
    }

    const agent = await this.agentRepository.save({
      ...data,
      uid,
      adminId,
    });

    const admin = await this.authService.findOneAdmin(adminId);

    await this.emailService.sendNotificationEmail(agent.email, {
      agent,
      admin,
    });

    const updatedAgent = await this.findOne(agent.id, adminId);
    if (updatedAgent.agents && updatedAgent.agents.length > 0) {
      let depthNumber = updatedAgent.depthNumber;
      for (const agent of updatedAgent.agents) {
        agent.depthNumber = depthNumber + 1;
        await this.agentRepository.save(agent);
        depthNumber++;
      }
    }

    return updatedAgent;
  }

  async getDepthAgent(agentId: number): Promise<Agent[]> {
    const checkedIds: number[] = [];
    const depthAgents: Agent[] = [];
    let currentAgentId = agentId;

    while (currentAgentId) {
      // Prevent infinite loops (prepare for loop structure)
      if (checkedIds.includes(currentAgentId)) {
        break;
      }

      checkedIds.push(currentAgentId);

      const agent = await this.agentRepository.findOne({
        where: { id: currentAgentId, isEnabled: true },
      });

      if (!agent) {
        break;
      }

      depthAgents.push(agent);
      currentAgentId = agent.parentAgentId;

      if (!currentAgentId) {
        break;
      }
    }

    return depthAgents;
  }

  async getAgentByUID(uid: string): Promise<Agent> {
    const agent = await this.agentRepository.findOne({
      where: { uid, isEnabled: true },
    });
    if (!agent) {
      throw new NotFoundException(`Agent with UID ${uid} not found`);
    }
    return agent;
  }

  async countTotalAgents(adminId: number) {
    const totalAgents = await this.agentRepository.count({
      where: { adminId: adminId },
    });
    return totalAgents;
  }
}
