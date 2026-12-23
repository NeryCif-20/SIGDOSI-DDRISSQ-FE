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

export function toHealthFacilityPayload(
  data: HealthFacilityData,
  isUpdate: boolean,
): HealthFacilityPayload {
  const notes = data.notes.trim();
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
    notes: isUpdate ? notes : notes || null,
    location: data.location,
  };
}

export function toHealthFacilityLabel({ type, community, isHeadquarters }: HealthFacility) {
  const headquarters = isHeadquarters ? ' · Sede' : '';
  return `${type.name} (${community.name}, ${community.riss.name}, ${community.riss.dms.name})${headquarters}`;
}

export function filterHealthFacilities(
  healthFacilities: HealthFacility[],
  selectedDms: string[],
  selectedRiss: string[],
  selectedCommunities: string[],
) {
  return healthFacilities.filter(
    ({ community }) =>
      (!selectedDms.length || selectedDms.includes(community.riss.dms.id)) &&
      (!selectedRiss.length || selectedRiss.includes(community.riss.id)) &&
      (!selectedCommunities.length || selectedCommunities.includes(community.id)),
  );
}

export function normalizeHealthFacilities(
  selectedHealthFacilities: string[],
  healthFacilities: HealthFacility[],
  selectedDms: string[],
  selectedRiss: string[],
  selectedCommunities: string[],
) {
  const isRestricted = selectedDms.length || selectedRiss.length || selectedCommunities.length;
  if (!isRestricted || !selectedHealthFacilities.length) {
    return selectedHealthFacilities;
  }
  const allowed = new Set(
    filterHealthFacilities(healthFacilities, selectedDms, selectedRiss, selectedCommunities).map(
      ({ id }) => id,
    ),
  );
  return selectedHealthFacilities.filter((id) => allowed.has(id));
}
