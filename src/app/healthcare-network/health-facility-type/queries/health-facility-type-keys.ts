import { HealthFacilityTypeQueryParams } from '../types/health-facility-type-types';

export const healthFacilityTypeKeys = {
  all: ['healthFacilityType'] as const,
  lists: () => [...healthFacilityTypeKeys.all, 'list'] as const,
  list: (filters: HealthFacilityTypeQueryParams) =>
    [...healthFacilityTypeKeys.lists(), filters] as const,
  details: () => [...healthFacilityTypeKeys.all, 'detail'] as const,
  detail: (id: string) => [...healthFacilityTypeKeys.details(), id] as const,
};
