import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MailDomainEntity } from './entities/mail-domain.entity';
import { CreateMailDomainDto } from './dto/create-mail-domain.dto';
import { UpdateMailDomainDto } from './dto/update-mail-domain.dto';
import { ListMailDomainDto } from './dto/list-mail-domain.dto';
import { PaginateData } from 'src/types/pagination';
import { Domain } from '../domain/entities/domain.entity';
import { SshExecutorService } from 'src/config/ssh-executor/ssh-executor.service';
import { escapeshellargJS } from 'src/utils/escapeshellarg';

@Injectable()
export class MailDomainsService {
  constructor(
    @InjectRepository(MailDomainEntity)
    private mailDomainRepository: Repository<MailDomainEntity>,
    @InjectRepository(Domain)
    private domainRepository: Repository<Domain>,
    private sshExecutorService: SshExecutorService,
  ) {}

  async create(
    createMailDomainDto: CreateMailDomainDto,
  ): Promise<MailDomainEntity> {
    const domain = await this.domainRepository.findOne({
      where: { id: createMailDomainDto.domainId },
    });
    if (!domain) {
      throw new NotFoundException('Domain not found');
    }
    const entity = await this.mailDomainRepository.save({
      localPart: createMailDomainDto.localPart,
      password: createMailDomainDto.password,
      domainId: createMailDomainDto.domainId,
    });
    return this.mailDomainRepository.save(entity);
  }

  async findAll(
    options: ListMailDomainDto,
  ): Promise<PaginateData<MailDomainEntity>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy } = options;

    const qb = this.mailDomainRepository
      .createQueryBuilder('mailDomain')
      .innerJoin(Domain, 'domain', 'domain.id = mailDomain.domainId');

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          qb.andWhere(`mailDomain.${field} LIKE :searchQuery${index}`, {
            [`searchQuery${index}`]: `%${searchQuery[index]}%`,
          });
        } else {
          qb.andWhere(`${field} LIKE :searchQuery${index}`, {
            [`searchQuery${index}`]: `%${searchQuery[index]}%`,
          });
        }
      });
    }

    if (orderBy.field) {
      qb.orderBy(`mailDomain.${orderBy.field}`, orderBy.direction);
    } else {
      qb.orderBy('mailDomain.createdAt', 'DESC');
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

  async findOne(id: number): Promise<MailDomainEntity> {
    const qb = this.mailDomainRepository
      .createQueryBuilder('mailDomain')
      .leftJoinAndSelect('mailDomain.domain', 'domain')
      .where('mailDomain.id = :id', { id });

    const result = await qb.getOne();
    if (!result) {
      throw new NotFoundException(`Mail domain with ID ${id} not found`);
    }
    return result;
  }

  async update(
    id: number,
    updateMailDomainDto: UpdateMailDomainDto,
  ): Promise<MailDomainEntity> {
    const entity = await this.findOne(id);
    Object.assign(entity, updateMailDomainDto);
    return this.mailDomainRepository.save(entity);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.mailDomainRepository.softDelete(id);
  }

  async registerMailService(id: number): Promise<void> {
    try {
      const mailDomain = await this.findOne(id);

      const domainName = mailDomain.domain.domain;
      const mailAdress = `${mailDomain.localPart}@${domainName}`;
      const userName = `${mailDomain.localPart}_${domainName}`;

      const mailAddressEsc = escapeshellargJS(mailAdress);
      const userNameEsc = escapeshellargJS(userName);
      const passwordEsc = escapeshellargJS(mailDomain.password);

      console.log(
        'registerMailDomain',
        mailAddressEsc,
        userNameEsc,
        passwordEsc,
      );

      await this.sshExecutorService.registerMailDomain(
        mailAddressEsc,
        userNameEsc,
        passwordEsc,
        'add_mail_user.sh',
      );
    } catch (error) {
      console.error('Error registering mail domain:', error);
      throw error;
    }
  }
}
