import { RissQueryParams } from '../types/riss-types';

export const rissKeys = {
  all: ['riss'] as const,
  lists: () => [...rissKeys.all, 'list'] as const,
  list: (filters: RissQueryParams) => [...rissKeys.lists(), filters] as const,
  details: () => [...rissKeys.all, 'detail'] as const,
  detail: (id: string) => [...rissKeys.details(), id] as const,
};
