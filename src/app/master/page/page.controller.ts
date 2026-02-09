import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Req,
  UseGuards,
  Put,
  Query,
} from '@nestjs/common';
import { PageService } from './page.service';
import { CreatePageDto } from './dto/create-page.dto';
import { UpdatePageDto } from './dto/update-page.dto';
import { ListPageDto } from './dto/list-page.dto';
import { JwtAuthGuard } from 'src/app/auth/guards/jwt-auth.guard';

@Controller('api/v1/page')
export class PageController {
  constructor(private readonly pageService: PageService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createPageDto: CreatePageDto, @Req() req) {
    createPageDto.adminId = req.adminId;
    return this.pageService.create(createPageDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll(@Req() req) {
    const {
      page,
      limit,
      searchFieldName,
      searchQuery,
      orderByField,
      orderByDirection,
    } = req.query;
    let field = [];
    let query = [];
    if (searchFieldName && searchQuery) {
      field = searchFieldName.toString().split(',');
      query = searchQuery.toString().split(',');
    }

    const options: ListPageDto = {
      paginateOptions: {
        page: Number(page) || 1,
        limit: Number(limit) || 10,
      },
      searchFieldName: field,
      searchQuery: query,
      orderBy: {
        field: orderByField || 'createdAt',
        direction: orderByDirection || 'DESC',
      },
      adminId: req.adminId,
    };
    return this.pageService.findAll(options);
  }

  @Put('change-visibility/:id')
  @UseGuards(JwtAuthGuard)
  changeVisibility(@Param('id') id: string) {
    return this.pageService.changeVisibility(+id);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) {
    return this.pageService.findOne(+id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() updatePageDto: UpdatePageDto) {
    return this.pageService.update(+id, updatePageDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.pageService.remove(+id);
  }

  @Get('/get/max-page')
  @UseGuards(JwtAuthGuard)
  getMaxPage(@Req() req) {
    return this.pageService.getMaxPage(req.adminId);
  }

  @Put('/set-main-page/:id')
  @UseGuards(JwtAuthGuard)
  setMainPage(@Param('id') id: string) {
    return this.pageService.setMainPage(+id);
  }

  @Get('/get/main-page')
  getMainPage(@Req() req) {
    const adminId = req.adminId;
    return this.pageService.findMainPage(adminId);
  }

  @Get('/get/detail-page')
  async getDetailPage(@Query('id') id: string, @Query('slug') slug: string) {
    let pageData;
    if (id) {
      pageData = await this.pageService.findOne(+id);
    } else if (slug) {
      pageData = await this.pageService.findBySlug(slug);
    }
    return pageData;
  }
}
