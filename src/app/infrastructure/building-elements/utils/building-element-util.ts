import { BuildingElement, BuildingElementData } from '../types/building-element-types';

export function toBuildingElementData({
  name,
  hasBuildingMaterial,
}: BuildingElement): BuildingElementData {
  return { name, hasBuildingMaterial };
}
