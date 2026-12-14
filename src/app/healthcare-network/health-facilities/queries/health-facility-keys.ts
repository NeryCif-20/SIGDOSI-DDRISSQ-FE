import { HealthFacilityQueryParams } from '../types/health-facility-types';

export const healthFacilityKeys = {
  all: ['healthFacilities'] as const,
  lists: () => [...healthFacilityKeys.all, 'list'] as const,
  list: (filters: HealthFacilityQueryParams) => [...healthFacilityKeys.lists(), filters] as const,
  details: () => [...healthFacilityKeys.all, 'detail'] as const,
  detail: (id: string) => [...healthFacilityKeys.details(), id] as const,
  filters: () => [...healthFacilityKeys.all, 'filters'] as const,
};
