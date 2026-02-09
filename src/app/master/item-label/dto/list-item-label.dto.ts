import { PaginateParams } from '../../../../types/pagination';

export interface ListItemLabelDto {
  paginateOptions: PaginateParams;
  searchFieldName: string[];
  searchQuery: string[];
  orderBy: {
    field: string;
    direction: 'ASC' | 'DESC';
  };
  adminId: number;
}
