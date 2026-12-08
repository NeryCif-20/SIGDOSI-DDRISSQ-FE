import { Paged } from '../types/pagination-types';

export function createEmptyPage<E>(page: number, size: number): Paged<E> {
  return {
    content: [],
    page: {
      totalElements: 0,
      totalPages: 0,
      size,
      number: page - 1,
    },
  };
}
