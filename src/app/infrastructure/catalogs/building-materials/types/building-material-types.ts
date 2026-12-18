import { Pageable } from '../../../../shared/types/pagination-types';

export interface BuildingMaterialData {
  code: string;
  name: string;
}

export interface BuildingMaterial extends BuildingMaterialData {
  id: string;
}

export interface BuildingMaterialQueryParams extends Pageable<BuildingMaterialSortValue> {
  search?: string;
}

interface CreateBuildingMaterialContext {
  action: 'create';
}

interface UpdateBuildingMaterialContext {
  action: 'update';
  buildingMaterial: BuildingMaterial;
}

export type ManageBuildingMaterialContext =
  CreateBuildingMaterialContext | UpdateBuildingMaterialContext;

export const BUILDING_MATERIAL_SORT_VALUES = [
  'code,asc',
  'code,desc',
  'name,asc',
  'name,desc',
] as const;

export type BuildingMaterialSortValue = (typeof BUILDING_MATERIAL_SORT_VALUES)[number];
