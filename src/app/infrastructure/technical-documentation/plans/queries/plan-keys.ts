import { PlanQueryParams } from '../types/plan-types';

export const planKeys = {
  all: ['plans'] as const,
  lists: () => [...planKeys.all, 'list'] as const,
  healthFacility: (healthFacilityId: string) => [...planKeys.lists(), healthFacilityId] as const,
  list: (healthFacilityId: string, filters: PlanQueryParams) =>
    [...planKeys.healthFacility(healthFacilityId), filters] as const,
};
