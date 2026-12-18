import { BuildingMaterial, BuildingMaterialData } from '../types/building-material-types';

export function toBuildingMaterialData({ code, name }: BuildingMaterial): BuildingMaterialData {
  return { code, name };
}
