import {
  HealthFacility,
  HealthFacilityData,
  HealthFacilityPayload,
} from '../types/health-facility-types';

export function toHealthFacilityData(healthFacility: HealthFacility): HealthFacilityData {
  return {
    community: healthFacility.community.id,
    type: healthFacility.type.id,
    isHeadquarters: healthFacility.isHeadquarters,
    status: healthFacility.status,
    totalLandArea: healthFacility.totalLandArea,
    buildingFootprint: healthFacility.buildingFootprint,
    availableExpansionArea: healthFacility.availableExpansionArea,
    propertyTenure: healthFacility.propertyTenure,
    propertyStatus: healthFacility.propertyStatus,
    notes: healthFacility.notes ?? '',
    location: healthFacility.location,
  };
}

export function toHealthFacilityPayload(data: HealthFacilityData): HealthFacilityPayload {
  return {
    community: data.community!,
    type: data.type!,
    isHeadquarters: data.isHeadquarters,
    status: data.status!,
    totalLandArea: data.totalLandArea!,
    buildingFootprint: data.buildingFootprint!,
    availableExpansionArea: data.availableExpansionArea!,
    propertyTenure: data.propertyTenure!,
    propertyStatus: data.propertyStatus!,
    notes: data.notes.trim() || null,
    location: data.location,
  };
}
