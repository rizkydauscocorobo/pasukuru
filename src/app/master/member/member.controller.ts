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
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  Res,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MemberService } from './member.service';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ListMemberDto } from './dto/list-member.dto';
import { multerConfig } from '../../../config/constant/multer';
import { Response } from 'express';

@Controller('api/v1/member')
@UseGuards(JwtAuthGuard)
export class MemberController {
  constructor(private readonly memberService: MemberService) {}

  @Post()
  @UseInterceptors(FileInterceptor('avatarFile', multerConfig))
  async create(
    @Body() createMemberDto: CreateMemberDto,
    @Request() req,
    @UploadedFile() avatarFile?: Express.Multer.File,
  ) {
    const adminId = req.adminId;
    return this.memberService.create(createMemberDto, adminId, avatarFile);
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

    const options: ListMemberDto = {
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

    return this.memberService.findAll(options);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number, @Request() req) {
    const adminId = req.adminId;
    return this.memberService.findOne(id, adminId);
  }

  @Put(':id')
  @UseInterceptors(FileInterceptor('avatarFile', multerConfig))
  update(
    @Request() req,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMemberDto: UpdateMemberDto,
    @UploadedFile() avatarFile?: Express.Multer.File,
  ) {
    const adminId = req.adminId;
    return this.memberService.update(id, updateMemberDto, adminId, avatarFile);
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Request() req,
    @Res() res: Response,
  ) {
    try {
      const adminId = req.adminId;
      await this.memberService.remove(id, adminId);
      res.status(200).json({ message: 'Member deleted successfully' });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  @Post('promote/:memberId')
  async promote(@Param('memberId') memberId: string, @Request() req) {
    const adminId = req.adminId;
    return this.memberService.promote(+memberId, adminId);
  }
}
