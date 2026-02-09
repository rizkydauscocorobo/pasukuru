import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
  Put,
  Req,
} from '@nestjs/common';
import { AdminService } from '../services/admin.service';
import { CreateAdminDto, SelfRegisterAdminDto } from '../dto/create-admin.dto';
import { UpdateAdminDto } from '../dto/update-admin.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { Admin } from '../entities/admin.entity';
import { MasterAdminJwtAuthGuard } from '../guards/master-admin-jwt-auth.guard';
import { ListAdminDto } from '../dto/list-admin.dto';

@Controller('api/v1/admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post()
  @UseGuards(MasterAdminJwtAuthGuard)
  async create(@Body() createAdminDto: CreateAdminDto): Promise<Admin> {
    return this.adminService.create(createAdminDto);
  }

  @Get()
  @UseGuards(MasterAdminJwtAuthGuard)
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

    const options: ListAdminDto = {
      paginateOptions: {
        page: Number(page) || 1,
        limit: Number(limit) || 10,
      },
      searchFieldName: field,
      searchQuery: query,
      orderBy: {
        field: orderByField || 'created_at',
        direction: orderByDirection || 'DESC',
      },
    };

    return this.adminService.findAll(options);
  }

  @Get('enabled')
  @UseGuards(JwtAuthGuard)
  async getEnabledAdmins(): Promise<Admin[]> {
    return this.adminService.getEnabledAdmins();
  }

  @Get(':id')
  @UseGuards(MasterAdminJwtAuthGuard)
  async findOne(@Param('id') id: string): Promise<Admin> {
    return this.adminService.findOne(+id);
  }

  @Put(':id')
  @UseGuards(MasterAdminJwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateAdminDto: UpdateAdminDto,
  ): Promise<Admin> {
    return this.adminService.update(+id, updateAdminDto);
  }

  @Delete(':id')
  @UseGuards(MasterAdminJwtAuthGuard)
  async remove(@Param('id') id: string): Promise<void> {
    return this.adminService.remove(+id);
  }

  @Patch(':id/enable')
  @UseGuards(JwtAuthGuard)
  async enable(@Param('id') id: string): Promise<Admin> {
    return this.adminService.enable(+id);
  }

  @Patch(':id/disable')
  @UseGuards(JwtAuthGuard)
  async disable(@Param('id') id: string): Promise<Admin> {
    return this.adminService.disable(+id);
  }

  @Post('/self-register')
  async selfRegister(
    @Body() createAdminDto: SelfRegisterAdminDto,
  ): Promise<Admin> {
    return this.adminService.selfRegister(createAdminDto);
  }

  @Put('/setup-status/update')
  @UseGuards(JwtAuthGuard)
  async updateSetupStatus(
    @Req() req,
    @Body() updateSetupStatusDto: { setupStatus: number },
  ): Promise<Admin> {
    const adminId = req.adminId;
    return this.adminService.updateSetupStatus(updateSetupStatusDto, adminId);
  }
}
