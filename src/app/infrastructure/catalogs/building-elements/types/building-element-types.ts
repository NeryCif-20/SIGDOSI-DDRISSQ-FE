import { Pageable } from '../../../../shared/types/pagination-types';

export interface BuildingElementData {
  name: string;
  hasBuildingMaterial: boolean;
}

export interface BuildingElement extends BuildingElementData {
  id: string;
}

export interface BuildingElementQueryParams extends Pageable<BuildingElementSortValue> {
  search?: string;
  hasBuildingMaterial?: boolean | null;
}

interface CreateBuildingElementContext {
  action: 'create';
}

interface UpdateBuildingElementContext {
  action: 'update';
  buildingElement: BuildingElement;
}

export type ManageBuildingElementContext =
  CreateBuildingElementContext | UpdateBuildingElementContext;

export const BUILDING_ELEMENT_SORT_VALUES = [
  'name,asc',
  'name,desc',
  'hasBuildingMaterial,asc',
  'hasBuildingMaterial,desc',
] as const;

export type BuildingElementSortValue = (typeof BUILDING_ELEMENT_SORT_VALUES)[number];
