import { FacilityElementQueryParams } from '../types/facility-element-types';

export const facilityElementKeys = {
  all: ['facilityElements'] as const,
  lists: () => [...facilityElementKeys.all, 'list'] as const,
  healthFacility: (healthFacilityId: string) =>
    [...facilityElementKeys.lists(), healthFacilityId] as const,
  list: (healthFacilityId: string, filters: FacilityElementQueryParams) =>
    [...facilityElementKeys.healthFacility(healthFacilityId), filters] as const,
};
