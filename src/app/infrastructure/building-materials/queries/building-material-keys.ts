import { BuildingMaterialQueryParams } from '../types/building-material-types';

export const buildingMaterialKeys = {
  all: ['buildingMaterial'] as const,
  lists: () => [...buildingMaterialKeys.all, 'list'] as const,
  list: (filters: BuildingMaterialQueryParams) =>
    [...buildingMaterialKeys.lists(), filters] as const,
  details: () => [...buildingMaterialKeys.all, 'detail'] as const,
  detail: (id: string) => [...buildingMaterialKeys.details(), id] as const,
};
