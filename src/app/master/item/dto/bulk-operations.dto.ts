import { IsArray, IsInt } from 'class-validator';

export class UpdateItemSortOrderDto {
  @IsArray()
  @IsInt({ each: true })
  itemIds: number[];
}

export class BulkDeleteItemsDto {
  @IsArray()
  @IsInt({ each: true })
  itemIds: number[];
}
