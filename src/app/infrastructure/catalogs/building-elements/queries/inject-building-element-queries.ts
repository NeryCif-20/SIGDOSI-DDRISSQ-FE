import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { BuildingElementApiService } from '../services/building-element-api-service';
import { BuildingElementQueryParams } from '../types/building-element-types';
import { buildingElementKeys } from './building-element-keys';

export function injectBuildingElementQueries() {
  const buildingElementApi = inject(BuildingElementApiService);

  const lists = () =>
    queryOptions({
      queryKey: buildingElementKeys.lists(),
      queryFn: () => firstValueFrom(buildingElementApi.getAll()),
    });

  const list = (filters: BuildingElementQueryParams) =>
    queryOptions({
      queryKey: buildingElementKeys.list(filters),
      queryFn: () => firstValueFrom(buildingElementApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: buildingElementKeys.detail(id),
      queryFn: () => firstValueFrom(buildingElementApi.get(id)),
    });

  return {
    lists,
    list,
    detail,
  };
}
