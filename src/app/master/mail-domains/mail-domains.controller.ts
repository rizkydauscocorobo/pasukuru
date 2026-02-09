import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Request,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { MailDomainsService } from './mail-domains.service';
import { CreateMailDomainDto } from './dto/create-mail-domain.dto';
import { UpdateMailDomainDto } from './dto/update-mail-domain.dto';
import { ListMailDomainDto } from './dto/list-mail-domain.dto';
import { MasterAdminJwtAuthGuard } from 'src/app/auth/guards/master-admin-jwt-auth.guard';

@Controller('api/v1/mail-domains')
@UseGuards(MasterAdminJwtAuthGuard)
export class MailDomainsController {
  constructor(private readonly mailDomainsService: MailDomainsService) {}

  @Post()
  async create(@Body() createMailDomainDto: CreateMailDomainDto) {
    return this.mailDomainsService.create(createMailDomainDto);
  }

  @Get()
  async findAll(@Request() req) {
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

    const options: ListMailDomainDto = {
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
    };
    return this.mailDomainsService.findAll(options);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.mailDomainsService.findOne(+id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateMailDomainDto: UpdateMailDomainDto,
  ) {
    return this.mailDomainsService.update(+id, updateMailDomainDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res: Response) {
    try {
      await this.mailDomainsService.remove(+id);
      return res.status(200).json({
        message: 'Mail domain deleted successfully',
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  @Post('register-mail-service/:id')
  async registerMailService(@Param('id') id: string, @Res() res: Response) {
    try {
      await this.mailDomainsService.registerMailService(+id);
      return res.status(200).json({
        message: 'Mail domain registered successfully',
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
  }
}
