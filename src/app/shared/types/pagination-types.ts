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

export interface Pageable {
  page?: number;
  size?: number;
  sort?: string[];
}
