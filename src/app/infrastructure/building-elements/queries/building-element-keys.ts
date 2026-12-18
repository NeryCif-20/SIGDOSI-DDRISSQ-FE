import { BuildingElementQueryParams } from '../types/building-element-types';

export const buildingElementKeys = {
  all: ['buildingElement'] as const,
  lists: () => [...buildingElementKeys.all, 'list'] as const,
  list: (filters: BuildingElementQueryParams) => [...buildingElementKeys.lists(), filters] as const,
  details: () => [...buildingElementKeys.all, 'detail'] as const,
  detail: (id: string) => [...buildingElementKeys.details(), id] as const,
};
