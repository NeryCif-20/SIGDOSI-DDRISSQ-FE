import { HealthFacilityType, HealthFacilityTypeData } from '../types/health-facility-type-types';

export function toHealthFacilityTypeData({
  code,
  name,
}: HealthFacilityType): HealthFacilityTypeData {
  return { code, name };
}
