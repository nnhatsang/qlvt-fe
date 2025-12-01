export type DefaultResponse<T> = {
  data: T;
  message: string;
  success?: boolean;
  code?: string;
};

export type DefaultResponseWithPagination<T> = {
  data: IPaginationResponse<T>;
  message: string;
  success?: boolean;
};

export type IPaginationResponse<T> = {
  items: T[];
  pagination: {
    page: number;
    perPage: number;
    count: number;
    totalPage: number;
    total: number;
  };
};
