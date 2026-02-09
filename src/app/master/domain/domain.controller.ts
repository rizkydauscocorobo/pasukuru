import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
  Res,
} from '@nestjs/common';
import { DomainService } from './domain.service';
import { CreateDomainDto } from './dto/create-domain.dto';
import { UpdateDomainDto } from './dto/update-domain.dto';
import { MasterAdminJwtAuthGuard } from '../../auth/guards/master-admin-jwt-auth.guard';
import { Domain } from './entities/domain.entity';
import { ListDomainDto } from './dto/list-domain.dto';
import { Response } from 'express';

@Controller('api/v1/domains')
@UseGuards(MasterAdminJwtAuthGuard)
export class DomainController {
  constructor(private readonly domainService: DomainService) {}

  @Post()
  async create(
    @Body() createDomainDto: CreateDomainDto,
    @Request() req,
  ): Promise<Domain> {
    return this.domainService.create(createDomainDto);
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

    const options: ListDomainDto = {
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
      adminId: req.adminId, // Use domain-based admin_id from middleware
    };
    return this.domainService.findAll(options);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req): Promise<Domain> {
    const adminId = req.adminId; // Use domain-based admin_id from middleware
    return this.domainService.findOne(+id, adminId);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateDomainDto: UpdateDomainDto,
    @Request() req,
  ): Promise<Domain> {
    const adminId = req.adminId; // Use domain-based admin_id from middleware
    return this.domainService.update(+id, updateDomainDto, adminId);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req, @Res() res: Response) {
    try {
      const adminId = req.adminId; // Use domain-based admin_id from middleware
      await this.domainService.remove(+id, adminId);
      return res.status(200).json({
        message: 'Domain deleted successfully',
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  @Get('check/availability')
  async checkAvailability(
    @Query('domain') domain: string,
    @Res() res: Response,
  ) {
    try {
      const isAvailable = await this.domainService.checkAvailability(domain);
      return res.status(200).json({
        message: 'Domain availability checked successfully',
        isAvailable,
      });
    } catch (error) {
      console.error('Error in checkAvailability:', error);
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  @Post('register/:id')
  async registerDomain(
    @Param('id') id: string,
    @Request() req,
  ): Promise<Domain> {
    const adminId = req.adminId; // Use domain-based admin_id from middleware
    return this.domainService.registerDomain(+id, adminId);
  }

  @Get('check/status/:id')
  async checkRegisterStatus(@Param('id') id: string, @Request() req) {
    const adminId = req.adminId; // Use domain-based admin_id from middleware
    return this.domainService.checkDomainRegisterStatus(+id, adminId);
  }

  @Post('apply-hosted-zone/:id')
  async applyHostedZone(@Param('id') id: string) {
    return this.domainService.applyHostedZone(+id);
  }

  @Post('apply-server/:id')
  async applyServer(@Param('id') id: string) {
    console.log(id);
    return this.domainService.serverApply(+id);
  }

  @Post('ssl-apply/:id')
  async applySsl(@Param('id') id: string) {
    return this.domainService.sslApply(+id);
  }

  @Post('ses-apply/:id')
  async applySes(@Param('id') id: string) {
    return this.domainService.sesApply(+id);
  }
}
