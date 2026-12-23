import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { HealthFacilityApiService } from '../services/health-facility-api-service';
import { HealthFacilityQueryParams } from '../types/health-facility-types';
import { healthFacilityKeys } from './health-facility-keys';

export function injectHealthFacilityQueries() {
  const healthFacilityApi = inject(HealthFacilityApiService);

  const lists = () =>
    queryOptions({
      queryKey: healthFacilityKeys.lists(),
      queryFn: () => firstValueFrom(healthFacilityApi.getAll()),
    });

  const list = (filters: HealthFacilityQueryParams) =>
    queryOptions({
      queryKey: healthFacilityKeys.list(filters),
      queryFn: () => firstValueFrom(healthFacilityApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: healthFacilityKeys.detail(id),
      queryFn: () => firstValueFrom(healthFacilityApi.get(id)),
    });

  const filters = () =>
    queryOptions({
      queryKey: healthFacilityKeys.filters(),
      queryFn: () => firstValueFrom(healthFacilityApi.getFilters()),
    });

  return {
    lists,
    list,
    detail,
    filters,
  };
}
