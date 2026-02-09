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
} from '@nestjs/common';
import { AttributeService } from './attribute.service';
import { CreateAttributeDto } from './dto/create-attribute.dto';
import { UpdateAttributeDto } from './dto/update-attribute.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ListItemDto } from '../item/dto/list-item.dto';

@UseGuards(JwtAuthGuard)
@Controller('master/attribute')
export class AttributeController {
    constructor(private readonly attributeService: AttributeService) { }

    @Post()
    create(@Body() createAttributeDto: CreateAttributeDto, @Request() req) {
        return this.attributeService.create(createAttributeDto, req.user.adminId);
    }

    @Post('list')
    findAll(@Body() listItemDto: ListItemDto, @Request() req) {
        listItemDto.adminId = req.user.adminId;
        return this.attributeService.findAll(listItemDto);
    }

    @Get(':id')
    findOne(@Param('id') id: string, @Request() req) {
        return this.attributeService.findOne(+id, req.user.adminId);
    }

    @Patch(':id')
    update(
        @Param('id') id: string,
        @Body() updateAttributeDto: UpdateAttributeDto,
        @Request() req,
    ) {
        return this.attributeService.update(
            +id,
            updateAttributeDto,
            req.user.adminId,
        );
    }

    @Delete(':id')
    remove(@Param('id') id: string, @Request() req) {
        return this.attributeService.remove(+id, req.user.adminId);
    }
}
