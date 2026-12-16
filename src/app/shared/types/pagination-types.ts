interface Page {
  size: number;
  totalElements: number;
  totalPages: number;
  number: number;
}

export interface Paged<E> {
  content: E[];
  page: Page;
}

export interface Pageable<S = string> {
  page?: number;
  size?: number;
  sort?: S[];
}

export interface PageQueryParamsOptions {
  pageSizes: readonly [number, ...number[]];
  defaultPage: number;
}
