import { PaginateParams } from 'src/types/pagination';

export interface ListMailDomainDto {
  paginateOptions: PaginateParams;
  searchFieldName: string[];
  searchQuery: string[];
  orderBy: {
    field: string;
    direction: 'ASC' | 'DESC';
  };
}
