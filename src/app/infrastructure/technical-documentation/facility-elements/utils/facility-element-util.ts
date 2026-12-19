import {
  FacilityElement,
  FacilityElementData,
  FacilityElementPayload,
} from '../types/facility-element-types';

export function toFacilityElementData({
  buildingElement,
  buildingMaterial,
}: FacilityElement): FacilityElementData {
  return {
    buildingElement: buildingElement.id,
    buildingMaterial: buildingMaterial?.id ?? '',
  };
}

export function toFacilityElementPayload(
  { buildingElement, buildingMaterial }: FacilityElementData,
  hasBuildingMaterial: boolean,
): FacilityElementPayload {
  return {
    buildingElement,
    buildingMaterial: hasBuildingMaterial ? buildingMaterial : null,
  };
}
