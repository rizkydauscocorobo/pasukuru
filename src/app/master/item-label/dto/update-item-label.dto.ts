import { PartialType } from '@nestjs/mapped-types';
import { CreateItemLabelDto } from './create-item-label.dto';

export class UpdateItemLabelDto extends PartialType(CreateItemLabelDto) {}
