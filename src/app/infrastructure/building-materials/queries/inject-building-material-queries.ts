import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { BuildingMaterialApiService } from '../services/building-material-api-service';
import { BuildingMaterialQueryParams } from '../types/building-material-types';
import { buildingMaterialKeys } from './building-material-keys';

export function injectBuildingMaterialQueries() {
  const buildingMaterialApi = inject(BuildingMaterialApiService);

  const lists = () =>
    queryOptions({
      queryKey: buildingMaterialKeys.lists(),
      queryFn: () => firstValueFrom(buildingMaterialApi.getAll()),
    });

  const list = (filters: BuildingMaterialQueryParams) =>
    queryOptions({
      queryKey: buildingMaterialKeys.list(filters),
      queryFn: () => firstValueFrom(buildingMaterialApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: buildingMaterialKeys.detail(id),
      queryFn: () => firstValueFrom(buildingMaterialApi.get(id)),
    });

  return {
    lists,
    list,
    detail,
  };
}
