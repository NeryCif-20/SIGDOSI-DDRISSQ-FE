import { RequestQueryParams } from '../types/request-types';

export const requestKeys = {
  all: ['requests'] as const,
  lists: () => [...requestKeys.all, 'list'] as const,
  list: (healthFacilityId: string | undefined, filters: RequestQueryParams) =>
    [...requestKeys.lists(), healthFacilityId ?? null, filters] as const,
  details: () => [...requestKeys.all, 'detail'] as const,
  detail: (id: string) => [...requestKeys.details(), id] as const,
  filters: () => [...requestKeys.all, 'filters'] as const,
  statusChanges: () => [...requestKeys.all, 'status'] as const,
};
