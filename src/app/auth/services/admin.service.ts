import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Admin } from '../entities/admin.entity';
import { CreateAdminDto, SelfRegisterAdminDto } from '../dto/create-admin.dto';
import { UpdateAdminDto } from '../dto/update-admin.dto';
import { DomainService } from 'src/app/master/domain/domain.service';
import { ListAdminDto } from '../dto/list-admin.dto';
import { PaginateData } from 'src/types/pagination';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private adminRepository: Repository<Admin>,
    private dataSource: DataSource,
    private domainService: DomainService,
  ) { }

  async create(createAdminDto: CreateAdminDto): Promise<Admin> {
    // Check if email already exists
    const existingAdmin = await this.adminRepository.findOne({
      where: { email: createAdminDto.email },
    });

    if (existingAdmin) {
      throw new BadRequestException('Email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(createAdminDto.password, 10);

    const admin = this.adminRepository.create({
      ...createAdminDto,
      password: hashedPassword,
    });

    return this.adminRepository.save(admin);
  }

  async findAll(options: ListAdminDto): Promise<PaginateData<Admin>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy } = options;
    const queryBuilder = this.adminRepository.createQueryBuilder('admin');

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`admin.${field} LIKE :searchQuery${index}`, {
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
      queryBuilder.orderBy(`admin.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('admin.sort_no', 'ASC');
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

  async findOne(id: number): Promise<Admin> {
    const admin = await this.adminRepository.findOne({
      where: { id },
    });

    if (!admin) {
      throw new NotFoundException(`Admin with ID ${id} not found`);
    }

    return admin;
  }

  async findByEmail(email: string): Promise<Admin | null> {
    return this.adminRepository.findOne({
      where: { email },
      relations: ['domain'],
    });
  }

  async update(id: number, updateAdminDto: UpdateAdminDto): Promise<Admin> {
    const admin = await this.findOne(id);

    // Check if email is being changed and if it already exists
    if (updateAdminDto.email && updateAdminDto.email !== admin.email) {
      const existingAdmin = await this.adminRepository.findOne({
        where: { email: updateAdminDto.email },
      });

      if (existingAdmin) {
        throw new BadRequestException('Email already exists');
      }
    }

    // Hash password if provided
    if (updateAdminDto.password) {
      updateAdminDto.password = await bcrypt.hash(updateAdminDto.password, 10);
    }

    Object.assign(admin, updateAdminDto);
    return this.adminRepository.save(admin);
  }

  async remove(id: number): Promise<void> {
    const admin = await this.findOne(id);
    await this.adminRepository.softDelete(id);
  }

  async enable(id: number): Promise<Admin> {
    const admin = await this.findOne(id);
    admin.isEnabled = true;
    return this.adminRepository.save(admin);
  }

  async disable(id: number): Promise<Admin> {
    const admin = await this.findOne(id);
    admin.isEnabled = false;
    return this.adminRepository.save(admin);
  }

  async getEnabledAdmins(): Promise<Admin[]> {
    return this.adminRepository.find({
      where: { isEnabled: true },
      relations: ['domain'],
    });
  }

  async validateAdmin(email: string, password: string): Promise<Admin | null> {
    const admin = await this.findByEmail(email);

    if (admin && (await bcrypt.compare(password, admin.password))) {
      return admin;
    }

    return null;
  }

  async selfRegister(
    selfRegisterAdminDto: SelfRegisterAdminDto,
  ): Promise<Admin> {
    // Check if email already exists before starting transaction
    const existingAdmin = await this.adminRepository.findOne({
      where: { email: selfRegisterAdminDto.email },
    });

    if (existingAdmin) {
      throw new BadRequestException('Email already exists');
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const hashedPassword = await bcrypt.hash(
        selfRegisterAdminDto.password,
        10,
      );
      selfRegisterAdminDto.password = hashedPassword;
      const admin = await queryRunner.manager.save(Admin, selfRegisterAdminDto);
      const masterDomain = await this.domainService.getMasterDomain();

      const domainData = {
        adminId: admin.id,
        parentDomainId: masterDomain.id,
        domain: `${selfRegisterAdminDto.subDomain}.${masterDomain.domain}`,
        email: masterDomain.domain,
      };

      // Use transaction manager for domain creation
      const domain = await this.domainService.create(
        domainData,
        queryRunner.manager,
      );

      // Commit transaction before external operations to avoid connection timeout
      await queryRunner.commitTransaction();

      // Perform external operations (AWS, SSH) after transaction commits
      // This prevents connection timeout during long-running external operations
      try {
        await this.domainService.registerSubDomain(domain);
      } catch (externalError) {
        // Log external operation errors but don't fail the registration
        // The domain and admin are already created in the database
        console.error('Error during subdomain registration:', externalError);
        // Optionally, you might want to mark the domain with a status indicating
        // that external registration failed and needs retry
      }

      return admin;
    } catch (error) {
      await queryRunner.rollbackTransaction();

      // Handle duplicate entry error (race condition scenario)
      if (
        error?.code === 'ER_DUP_ENTRY' ||
        (error?.message &&
          typeof error.message === 'string' &&
          error.message.includes('Duplicate entry'))
      ) {
        throw new BadRequestException('Email already exists');
      }

      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async updateSetupStatus(updateSetupStatusDto: { setupStatus: number }, adminId: number): Promise<Admin> {
    const admin = await this.findOne(adminId);
    admin.setupStatus = updateSetupStatusDto.setupStatus;
    if (updateSetupStatusDto.setupStatus === 4) {
      admin.isSetupCompleted = true;
    }
    return this.adminRepository.save({
      ...admin,
      ...updateSetupStatusDto,
    });
  }
}
