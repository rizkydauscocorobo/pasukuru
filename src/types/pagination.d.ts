export interface PaginateData<T> {
  data: T[];
  totalData: number;
  currentPage: number;
  limit: number;
  totalPages: number;
}

export interface PaginateParams {
  page: number;
  limit: number;
}
