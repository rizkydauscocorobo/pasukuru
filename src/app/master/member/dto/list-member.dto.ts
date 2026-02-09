import { PaginateParams } from 'src/types/pagination';

export interface ListMemberDto {
  paginateOptions: PaginateParams;
  searchFieldName: string[];
  searchQuery: string[];
  orderBy: {
    field: string;
    direction: 'ASC' | 'DESC';
  };
  adminId: number;
}
