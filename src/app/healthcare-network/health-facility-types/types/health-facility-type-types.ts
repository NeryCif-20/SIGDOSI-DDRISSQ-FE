import { Pageable } from '../../../shared/types/pagination-types';

export interface HealthFacilityTypeData {
  code: string;
  name: string;
}

export interface HealthFacilityType extends HealthFacilityTypeData {
  id: string;
}

export interface HealthFacilityTypeQueryParams extends Pageable<HealthFacilityTypeSortValue> {
  search?: string;
}

interface CreateHealthFacilityTypeContext {
  action: 'create';
}

interface UpdateHealthFacilityTypeContext {
  action: 'update';
  healthFacilityType: HealthFacilityType;
}

export type ManageHealthFacilityTypeContext =
  CreateHealthFacilityTypeContext | UpdateHealthFacilityTypeContext;

export const HEALTH_FACILITY_TYPE_SORT_VALUES = [
  'code,asc',
  'code,desc',
  'name,asc',
  'name,desc',
] as const;

export type HealthFacilityTypeSortValue = (typeof HEALTH_FACILITY_TYPE_SORT_VALUES)[number];
