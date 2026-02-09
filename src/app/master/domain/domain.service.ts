import {
  BadRequestException,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, EntityManager, Not, IsNull } from 'typeorm';
import { Domain } from './entities/domain.entity';
import { CreateDomainDto } from './dto/create-domain.dto';
import { UpdateDomainDto } from './dto/update-domain.dto';
import { ListDomainDto } from './dto/list-domain.dto';
import { PaginateData } from 'src/types/pagination';
import { AwsRoute53DomainsService } from 'src/config/aws-client/services/aws-route-53-domains.service';
import { AwsRoute53Service } from 'src/config/aws-client/services/aws-route-53.service';

import { DomainRegisterStatus } from './enum/domain-register-status.enum';
import { SshExecutorService } from 'src/config/ssh-executor/ssh-executor.service';
import { AwsSesService } from 'src/config/aws-client/services/aws-ses.service';

@Injectable()
export class DomainService {
  constructor(
    @InjectRepository(Domain)
    private domainRepository: Repository<Domain>,
    private awsRoute53DomainsService: AwsRoute53DomainsService,
    private awsRoute53Service: AwsRoute53Service,
    @Inject('MASTER_DOMAIN') private masterDomain: string,
    private sshExecutorService: SshExecutorService,
    private awsSesService: AwsSesService,
  ) {}

  /**
   * Get admin_id by domain hostname
   * @param hostname - The domain hostname (e.g., 'example.com')
   * @returns admin_id or default value (1) if domain not found
   */
  async getAdminIdByDomain(hostname: string): Promise<number> {
    try {
      // Remove protocol and www prefix if present
      const cleanDomain = hostname
        .replace(/^https?:\/\//, '')
        .replace(/^www\./, '')
        .toLowerCase();

      const domain = await this.domainRepository.findOne({
        where: {
          domain: cleanDomain,
        },
      });

      if (domain && domain.adminId) {
        return domain.adminId;
      }

      // Return default admin_id if domain not found
      return 1;
    } catch (error) {
      console.error('Error getting admin_id by domain:', error);
      // Return default admin_id on error
      return 1;
    }
  }

  /**
   * Get domain by hostname
   * @param hostname - The domain hostname
   * @returns Domain entity or null if not found
   */
  async getDomainByHostname(hostname: string): Promise<Domain | null> {
    try {
      const cleanDomain = hostname
        .replace(/^https?:\/\//, '')
        .replace(/^www\./, '')
        .toLowerCase();

      return await this.domainRepository.findOne({
        where: {
          domain: cleanDomain,
        },
        relations: ['admin'],
      });
    } catch (error) {
      console.error('Error getting domain by hostname:', error);
      return null;
    }
  }

  /**
   * Extract domain from request headers
   * @param request - Express request object
   * @returns domain hostname
   */
  extractDomainFromRequest(request: any): string {
    // Try to get domain from various headers
    const host =
      request.headers['origin'] ||
      request.headers.host ||
      request.headers['x-forwarded-host'] ||
      request.headers['x-original-host'] ||
      'localhost';

    // Remove protocol if present, but keep the port
    return host.replace(/^https?:\/\//, '');
  }

  // CRUD Operations

  /**
   * Create a new domain
   * @param createDomainDto - Domain creation data
   * @param manager - Optional EntityManager for transaction support
   * @returns Created domain
   */
  async create(
    createDomainDto: CreateDomainDto,
    manager?: EntityManager,
  ): Promise<Domain> {
    // Validate domain name format to prevent misconfiguration
    const domainName = createDomainDto.domain;
    // Basic regex for validating domain name: no protocol, no illegal characters, valid TLD
    // Allows subdomains (e.g., sub.domain.com)
    const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,}$/;

    if (!domainRegex.test(domainName)) {
      throw new BadRequestException(
        'Invalid domain name format. Please provide a valid domain (e.g., "example.com" or "sub.example.com") with no protocol (http/https) or paths.',
      );
    }
    const repository = manager
      ? manager.getRepository(Domain)
      : this.domainRepository;
    const domain = repository.create(createDomainDto);
    return repository.save(domain);
  }

  /**
   * Find all domains with pagination and filtering
   * @param options - List options including pagination and search
   * @returns Paginated domain data
   */
  async findAll(options: ListDomainDto): Promise<PaginateData<Domain>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.domainRepository.createQueryBuilder('domain');

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`domain.${field} LIKE :searchQuery${index}`, {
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
      queryBuilder.orderBy(`domain.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('domain.createdAt', 'DESC');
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

  /**
   * Find domain by ID
   * @param id - Domain ID
   * @param adminId - Admin ID for authorization
   * @returns Domain entity
   */
  async findOne(id: number, adminId: number): Promise<Domain> {
    const domain = await this.domainRepository.findOne({
      where: { id },
      relations: ['parentDomain', 'childDomains'],
    });

    if (!domain) {
      throw new NotFoundException(`Domain with ID ${id} not found`);
    }

    return domain;
  }

  /**
   * Update domain
   * @param id - Domain ID
   * @param updateDomainDto - Update data
   * @param adminId - Admin ID for authorization
   * @returns Updated domain
   */
  async update(
    id: number,
    updateDomainDto: UpdateDomainDto,
    adminId: number,
  ): Promise<Domain> {
    const domain = await this.findOne(id, adminId);
    Object.assign(domain, updateDomainDto);
    return this.domainRepository.save(domain);
  }

  /**
   * Remove domain (soft delete)
   * @param id - Domain ID
   * @param adminId - Admin ID for authorization
   */
  async remove(id: number, adminId: number): Promise<void> {
    const domain = await this.findOne(id, adminId);
    await this.domainRepository.softDelete(id);
  }

  /**
   * Find domain by hostname (for middleware use)
   * @param hostname - Domain hostname
   * @returns Domain entity or null
   */
  async findByHostname(hostname: string): Promise<Domain | null> {
    const cleanDomain = hostname
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .toLowerCase();

    return await this.domainRepository.findOne({
      where: { domain: cleanDomain },
    });
  }

  async checkAvailability(domain: string): Promise<boolean> {
    const availability =
      await this.awsRoute53DomainsService.checkAvailablityDomain(domain);
    return availability === 'AVAILABLE';
  }

  async registerDomain(id: number, adminId: number) {
    try {
      let domain = await this.findOne(id, adminId);
      const result = await this.awsRoute53DomainsService.domainRegister(
        domain.domain,
      );
      const operationId = result.OperationId;

      await this.domainRepository.update(id, {
        operationId,
        domainRegisterStatusTypeId: DomainRegisterStatus.SUBMITTED,
      });

      domain = await this.findOne(id, adminId);
      return domain;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async checkDomainRegisterStatus(id: number, adminId: number) {
    try {
      const domain = await this.findOne(id, adminId);
      const result =
        await this.awsRoute53DomainsService.checkDomainRegisterStatus(
          domain.operationId,
        );

      await this.domainRepository.update(id, {
        domainRegisterStatusTypeId: DomainRegisterStatus[result.Status],
      });

      return {
        statusId: DomainRegisterStatus[result.Status],
        domainName: domain.domain,
        message: result.Message,
        submittedDate: result.SubmittedDate,
      };
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        'Error checking domain register status',
      );
    }
  }

  async getMasterDomain() {
    const domain = await this.findByHostname(this.masterDomain);
    if (!domain) {
      throw new NotFoundException(
        `Master domain ${this.masterDomain} not found`,
      );
    }
    return domain;
  }

  async registerSubDomain(sourceDomain: Domain) {
    try {
      const domain = await this.findOne(sourceDomain.id, sourceDomain.adminId);

      await this.awsRoute53Service.subDomainHostedZone(domain);
      domain.isHostZoneApplicable = true;
      await this.domainRepository.save(domain);

      await this.sslApply(domain.id);

      return domain;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException('Error registering subdomain');
    }
  }

  async applyHostedZone(id: number) {
    try {
      // Get the domain first to determine the adminId
      const domainData = await this.domainRepository.findOne({
        where: { id },
      });

      if (!domainData) {
        throw new NotFoundException(`Domain with ID ${id} not found`);
      }

      const domain = await this.findOne(id, domainData.adminId);
      const result = await this.awsRoute53Service.domainHostedZone(domain);
      if (result.hostedZoneId) {
        domain.hostedZoneId = result.hostedZoneId;
      }
      if (result.dns && result.dns.length > 0) {
        domain.dns = JSON.stringify(result.dns);
      }

      domain.isHostZoneApplicable = true;
      await this.domainRepository.save(domain);
      return domain;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException('Error applying hosted zone');
    }
  }

  async serverApply(id: number) {
    try {
      const domain = await this.findOne(id, id);
      await this.sshExecutorService.applyServerScript(
        domain.domain,
        'create_nginx_conf.sh',
      );
      domain.isServerApplicable = true;
      await this.domainRepository.save(domain);
      return domain;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException('Error applying server');
    }
  }

  async sslApply(id: number) {
    try {
      const domain = await this.findOne(id, id);
      if (domain.isSslApplicable) {
        throw new BadRequestException('Domain already has SSL');
      }

      const masterId = domain.parentDomain ? domain.parentDomain.id : domain.id;
      const masterDomain = await this.findOne(masterId, id);
      if (!masterDomain) {
        throw new NotFoundException(`Domain with ID ${id} not found`);
      }

      const domainNames = [masterDomain.domain];
      for (const child of masterDomain.childDomains || []) {
        domainNames.push(child.domain);
      }
      // domainNames.push(`*.${masterDomain.domain}`);
      const domainNamesStr = domainNames.join(' ');
      console.log(domainNamesStr);

      await this.sshExecutorService.applyServerScript(
        domainNamesStr,
        'ssl_setup.sh',
      );

      const ids = [
        masterDomain.id,
        ...(masterDomain.childDomains || []).map((d) => d.id),
      ];
      await this.domainRepository.update(
        { id: In(ids) },
        { isSslApplicable: true },
      );

      return await this.findOne(id, id);
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException('Error applying SSL');
    }
  }

  async sesApply(id: number) {
    try {
      const domain = await this.findOne(id, id);
      const result = await this.awsSesService.sesApply(domain);
      if (!result.isRegistered) {
        domain.isSesApplicable = true;
        await this.domainRepository.save(domain);
        return domain;
      } else {
        throw new BadRequestException('Domain already has SES config');
      }
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException('Error applying SES');
    }
  }

  async countTotalDomains() {
    const total = await this.domainRepository.count();
    return total;
  }

  async countTotalDomainPurchasedViaPassukuru() {
    const total = await this.domainRepository.count({
      where: {
        parentDomainId: IsNull(),
      },
    });
    return total;
  }

  async countTotalSubDomains() {
    const total = await this.domainRepository.count({
      where: {
        parentDomainId: Not(IsNull()),
      },
    });
    return total;
  }

  async recentDomainActivities() {
    const { entities, raw } = await this.domainRepository
      .createQueryBuilder('domain')
      .leftJoin('admins', 'admin', 'admin.id = domain.adminId')
      .addSelect([
        'admin.id',
        'admin.email',
        'admin.company',
        'admin.managerName',
      ])
      .orderBy('domain.createdAt', 'DESC')
      .take(5)
      .getRawAndEntities();

    // Map admin data from raw results to entities
    return entities.map((entity, index) => {
      const rawData = raw[index];
      if (rawData && rawData['admin_id']) {
        (entity as any).admin = {
          id: rawData['admin_id'],
          email: rawData['admin_email'],
          company: rawData['admin_company'],
          managerName: rawData['admin_manager_name'],
        };
      }
      return entity;
    });
  }
}
