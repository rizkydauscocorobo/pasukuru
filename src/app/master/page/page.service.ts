import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePageDto } from './dto/create-page.dto';
import { UpdatePageDto } from './dto/update-page.dto';
import { ListPageDto } from './dto/list-page.dto';
import { Page } from './entities/page.entity';
import { PaginateData } from 'src/types/pagination';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { PageVisibilityType } from './enums/page-visibility-type.enum';
import { PageVersion } from './entities/page-version.entity';
import { PageComponent } from './entities/page-component.entity';
import { AdminService } from 'src/app/auth/services/admin.service';

@Injectable()
export class PageService {
  constructor(
    @InjectRepository(Page)
    private pageRepository: Repository<Page>,
    @InjectRepository(PageVersion)
    private pageVersionRepository: Repository<PageVersion>,
    private adminService: AdminService,
    private dataSource: DataSource,
  ) {}

  async create(createPageDto: CreatePageDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const countPage = await queryRunner.manager.count(Page, {
        where: {
          adminId: createPageDto.adminId,
        },
      });

      const page = await queryRunner.manager.save(Page, {
        adminId: createPageDto.adminId,
        pageName: `LP Page ${countPage + 1}`,
        visibility: PageVisibilityType.PRIVATE,
      });

      await queryRunner.manager.save(PageVersion, {
        pageId: page.id,
        isInUsed: true,
      });

      await queryRunner.commitTransaction();
      return page;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(options: ListPageDto): Promise<PaginateData<Page>> {
    const { paginateOptions, searchFieldName, searchQuery, orderBy, adminId } =
      options;

    const queryBuilder = this.pageRepository
      .createQueryBuilder('page')
      .where('page.admin_id = :adminId', { adminId });

    if (searchFieldName.length > 0) {
      searchFieldName.forEach((field, index) => {
        const fieldArr = field.split('.');
        if (fieldArr.length == 1) {
          queryBuilder.andWhere(`page.${field} LIKE :searchQuery${index}`, {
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
      queryBuilder.orderBy(`page.${orderBy.field}`, orderBy.direction);
    } else {
      queryBuilder.orderBy('page.createdAt', 'DESC');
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

  async findOne(id: number): Promise<Page> {
    const queryBuilder = await this.pageRepository.findOne({
      where: {
        id,
        pageVersions: {
          isInUsed: true,
        },
      },
      order: {
        createdAt: 'DESC',
      },
      relations: [
        'pageVersions',
        'pageVersions.pageComponents',
        'admin',
        'publishedPageVersion',
        'publishedPageVersion.pageComponents',
      ],
    });

    if (!queryBuilder) {
      throw new NotFoundException('Page template revision not found');
    }
    return queryBuilder;
  }

  async update(id: number, updatePageDto: UpdatePageDto) {
    const { pageName, slug, pageComponents, stripeSecretKey } = updatePageDto;

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();

    await queryRunner.startTransaction();

    try {
      const page = await queryRunner.manager.findOne(Page, {
        where: { id },
      });

      if (!page) {
        throw new NotFoundException('Page not found');
      }

      Object.assign(page, { pageName, slug });
      await queryRunner.manager.save(page);

      const listPageVersionPage = await queryRunner.manager.find(PageVersion, {
        where: {
          pageId: id,
        },
      });

      for (const pageVersion of listPageVersionPage) {
        await queryRunner.manager.save(PageVersion, {
          id: pageVersion.id,
          pageId: id,
          isInUsed: false,
        });
      }

      const pageVersion = await queryRunner.manager.save(PageVersion, {
        pageId: id,
        isInUsed: true,
        stripeSecretKey: stripeSecretKey,
      });

      for (const component of pageComponents) {
        await queryRunner.manager.save(PageComponent, {
          versionId: pageVersion.id,
          componentName: component.componentName,
          componentType: component.componentType,
          componentDefinition: component.componentDefinition,
          htmlDefinition: component.htmlDefinition,
        });
      }

      await queryRunner.commitTransaction();
      return page;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async remove(id: number) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const pageVersions = await queryRunner.manager.find(PageVersion, {
        where: {
          pageId: id,
        },
      });

      for (const pageVersion of pageVersions) {
        await queryRunner.manager.delete(PageComponent, {
          versionId: pageVersion.id,
        });
      }

      await queryRunner.manager.delete(PageVersion, {
        pageId: id,
      });

      await queryRunner.manager.softDelete(Page, {
        id,
      });

      await queryRunner.commitTransaction();

      return { message: 'Page removed successfully' };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async changeVisibility(id: number) {
    let isMainPage = false;
    const page = await this.pageRepository.findOne({
      where: { id },
    });

    const otherPages = await this.pageRepository.find({
      where: {
        adminId: page.adminId,
      },
    });

    if (otherPages.length === 1) {
      isMainPage = true;
    }

    const visibility =
      page.visibility === PageVisibilityType.PRIVATE
        ? PageVisibilityType.PUBLIC
        : PageVisibilityType.PRIVATE;

    const pageVersion = await this.pageVersionRepository.findOne({
      where: {
        pageId: id,
        isInUsed: true,
      },
    });

    if (!pageVersion) {
      throw new NotFoundException(
        'Can not change visibility, page version not found',
      );
    }

    let publishedPageVersionId = null;
    if (visibility === PageVisibilityType.PUBLIC) {
      publishedPageVersionId = pageVersion.id;
    }

    await this.pageRepository.save({
      id: page.id,
      visibility,
      publishedPageVersionId,
      isMain: isMainPage,
    });

    return this.findOne(id);
  }

  async findBySlug(slug: string): Promise<Page> {
    const page = await this.pageRepository.findOne({
      where: { slug },
      relations: [
        'publishedPageVersion',
        'publishedPageVersion.pageComponents',
        'pageVersions',
        'pageVersions.pageComponents',
      ],
    });

    if (!page) {
      throw new NotFoundException('Page not found');
    }

    return page;
  }

  async findPublishedPageVersion(pageId: number): Promise<Page> {
    const page = await this.pageRepository.findOne({
      where: { id: pageId },
      relations: ['publishedPageVersion'],
    });

    if (!page) {
      throw new NotFoundException('Page not found');
    }

    return page;
  }

  async getMaxPage(adminId: number) {
    const admin = await this.adminService.findOne(adminId);

    if (!admin) {
      throw new NotFoundException('Admin not found');
    }

    return {
      maxPage: admin.maxPage,
    };
  }

  async setMainPage(pageId: number) {
    const page = await this.pageRepository.findOne({
      where: { id: pageId },
    });

    if (!page) {
      throw new NotFoundException('Page not found');
    }

    // Check if any page is already set as main
    const existingMainPage = await this.pageRepository.findOne({
      where: { isMain: true },
    });

    // If exists, set it to false
    if (existingMainPage) {
      await this.pageRepository.save({
        id: existingMainPage.id,
        isMain: false,
      });
    }

    // Set the new page as main
    await this.pageRepository.save({
      id: page.id,
      isMain: true,
    });

    return this.findOne(pageId);
  }

  async findMainPage(adminId: number) {
    const mainPage = await this.pageRepository
      .createQueryBuilder('page')
      .leftJoinAndSelect('page.publishedPageVersion', 'publishedPageVersion')
      .leftJoinAndSelect(
        'publishedPageVersion.pageComponents',
        'publishedPageComponents',
      )
      .leftJoinAndSelect(
        'page.pageVersions',
        'pageVersions',
        'pageVersions.isInUsed = :isInUsed',
        { isInUsed: true },
      )
      .leftJoinAndSelect('pageVersions.pageComponents', 'pageVersionComponents')
      .where('page.isMain = :isMain', { isMain: true })
      .andWhere('page.adminId = :adminId', { adminId })
      .getOne();

    if (!mainPage) {
      return null;
    }

    if (!mainPage.publishedPageVersion && mainPage.pageVersions?.length) {
      mainPage.publishedPageVersion = mainPage.pageVersions[0];
    }

    delete mainPage.pageVersions;

    return mainPage;
  }
}
