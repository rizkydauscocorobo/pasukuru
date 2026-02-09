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
  Res,
} from '@nestjs/common';
import { AgentService } from './agent.service';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Agent } from './entities/agent.entity';
import { Response } from 'express';
import { RegisterAgentDto } from './dto/register-agent.dto';

@Controller('api/v1/agents')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() createAgentDto: CreateAgentDto,
    @Request() req,
  ): Promise<Agent> {
    const adminId = req.adminId;
    return this.agentService.create(createAgentDto, adminId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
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

    const options = {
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
    return this.agentService.findAll(options);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string, @Request() req): Promise<Agent> {
    const adminId = req.adminId;
    return this.agentService.findOne(+id, adminId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateAgentDto: UpdateAgentDto,
    @Request() req,
  ): Promise<Agent> {
    const adminId = req.adminId;
    return this.agentService.update(+id, updateAgentDto, adminId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string, @Request() req, @Res() res: Response) {
    try {
      const adminId = req.adminId;
      await this.agentService.remove(+id, adminId);
      return res.status(200).json({ message: 'Agent deleted successfully' });
    } catch (error) {
      return res
        .status(500)
        .json({ message: 'Agent deleted failed', error: error.message });
    }
  }

  @Post('register/public')
  async registerPublic(@Body() data: RegisterAgentDto, @Request() req) {
    return this.agentService.registerPublic(data, req);
  }

  @Get('depth/:id')
  async getDepthAgent(@Param('id') id: string) {
    return this.agentService.getDepthAgent(+id);
  }
}
