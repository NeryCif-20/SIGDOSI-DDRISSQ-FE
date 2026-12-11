import { DmsQueryParams } from '../types/dms-types';

export const dmsKeys = {
  all: ['dms'] as const,
  lists: () => [...dmsKeys.all, 'list'] as const,
  list: (filters: DmsQueryParams) => [...dmsKeys.lists(), filters] as const,
  details: () => [...dmsKeys.all, 'detail'] as const,
  detail: (id: string) => [...dmsKeys.details(), id] as const,
};
