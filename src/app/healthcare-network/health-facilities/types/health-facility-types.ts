import { Pageable } from '../../../shared/types/pagination-types';
import { Range } from '../../../shared/types/range-types';
import { Community } from '../../communities/types/community-types';
import { HealthFacilityType } from '../../health-facility-types/types/health-facility-type-types';

export const HEALTH_FACILITY_STATUSES = ['ACTIVE', 'UNDER_MAINTENANCE', 'INACTIVE'] as const;

export type HealthFacilityStatus = (typeof HEALTH_FACILITY_STATUSES)[number];

export const HEALTH_FACILITY_STATUS_LABELS: Record<HealthFacilityStatus, string> = {
  ACTIVE: 'Activo',
  UNDER_MAINTENANCE: 'En mantenimiento',
  INACTIVE: 'Inactivo',
};

export const PROPERTY_TENURES = ['OWN', 'MUNICIPAL', 'COMMUNITY', 'PRIVATE'] as const;

export type PropertyTenure = (typeof PROPERTY_TENURES)[number];

export const PROPERTY_TENURE_LABELS: Record<PropertyTenure, string> = {
  OWN: 'Propia',
  MUNICIPAL: 'Municipal',
  COMMUNITY: 'Comunitaria',
  PRIVATE: 'Privada',
};

export const PROPERTY_STATUSES = ['REGISTERED', 'DONATED', 'ASSIGNED', 'ON_LOAN'] as const;

export type PropertyStatus = (typeof PROPERTY_STATUSES)[number];

export const PROPERTY_STATUS_LABELS: Record<PropertyStatus, string> = {
  REGISTERED: 'Registrada',
  DONATED: 'Donada',
  ASSIGNED: 'Asignada',
  ON_LOAN: 'En préstamo',
};

export const HEADQUARTERS_VALUES = ['true', 'false'] as const;

export type HeadquartersValue = (typeof HEADQUARTERS_VALUES)[number];

export const HEADQUARTERS_LABELS: Record<HeadquartersValue, string> = {
  true: 'Sí',
  false: 'No',
};

export const HEALTH_FACILITY_TABS = ['general', 'images'] as const;

export type HealthFacilityTab = (typeof HEALTH_FACILITY_TABS)[number];

export const DEFAULT_HEALTH_FACILITY_TAB: HealthFacilityTab = 'general';

export interface GeoPoint {
  type: 'Point';
  coordinates: [longitude: number, latitude: number];
}

export interface HealthFacilityData {
  community: string;
  type: string;
  isHeadquarters: boolean;
  status: HealthFacilityStatus | null;
  totalLandArea: number | null;
  buildingFootprint: number | null;
  availableExpansionArea: number | null;
  propertyTenure: PropertyTenure | null;
  propertyStatus: PropertyStatus | null;
  notes: string;
}

export interface HealthFacilityPayload {
  community: string;
  type: string;
  isHeadquarters: boolean;
  status: HealthFacilityStatus;
  totalLandArea: number;
  buildingFootprint: number;
  availableExpansionArea: number;
  propertyTenure: PropertyTenure;
  propertyStatus: PropertyStatus;
  notes: string | null;
}

export interface HealthFacility {
  id: string;
  community: Community;
  type: HealthFacilityType;
  isHeadquarters: boolean;
  status: HealthFacilityStatus;
  totalLandArea: number;
  buildingFootprint: number;
  availableExpansionArea: number;
  propertyTenure: PropertyTenure;
  propertyStatus: PropertyStatus;
  notes: string | null;
  location: GeoPoint | null;
}

export interface HealthFacilityQueryParams extends Pageable<HealthFacilitySortValue> {
  dms?: string[];
  riss?: string[];
  communities?: string[];
  types?: string[];
  isHeadquarters?: HeadquartersValue[];
  statuses?: HealthFacilityStatus[];
  propertyTenures?: PropertyTenure[];
  propertyStatuses?: PropertyStatus[];
  minTotalLandArea?: number | null;
  maxTotalLandArea?: number | null;
  minBuildingFootprint?: number | null;
  maxBuildingFootprint?: number | null;
  minAvailableExpansionArea?: number | null;
  maxAvailableExpansionArea?: number | null;
}

export interface HealthFacilityFiltersResponse {
  totalLandArea: Range<number>;
  buildingFootprint: Range<number>;
  availableExpansionArea: Range<number>;
}

interface CreateHealthFacilityContext {
  action: 'create';
}

interface UpdateHealthFacilityContext {
  action: 'update';
  healthFacility: HealthFacility;
}

export type ManageHealthFacilityContext = CreateHealthFacilityContext | UpdateHealthFacilityContext;

export const HEALTH_FACILITY_SORT_VALUES = [
  'community.name,asc',
  'community.name,desc',
  'community.riss.name,asc',
  'community.riss.name,desc',
  'totalLandArea,asc',
  'totalLandArea,desc',
  'buildingFootprint,asc',
  'buildingFootprint,desc',
  'availableExpansionArea,asc',
  'availableExpansionArea,desc',
] as const;

export type HealthFacilitySortValue = (typeof HEALTH_FACILITY_SORT_VALUES)[number];
