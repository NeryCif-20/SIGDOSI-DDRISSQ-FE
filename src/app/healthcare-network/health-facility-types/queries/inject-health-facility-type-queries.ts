import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { HealthFacilityTypeApiService } from '../services/health-facility-type-api-service';
import { HealthFacilityTypeQueryParams } from '../types/health-facility-type-types';
import { healthFacilityTypeKeys } from './health-facility-type-keys';

export function injectHealthFacilityTypeQueries() {
  const healthFacilityTypeApi = inject(HealthFacilityTypeApiService);

  const lists = () =>
    queryOptions({
      queryKey: healthFacilityTypeKeys.lists(),
      queryFn: () => firstValueFrom(healthFacilityTypeApi.getAll()),
    });

  const list = (filters: HealthFacilityTypeQueryParams) =>
    queryOptions({
      queryKey: healthFacilityTypeKeys.list(filters),
      queryFn: () => firstValueFrom(healthFacilityTypeApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: healthFacilityTypeKeys.detail(id),
      queryFn: () => firstValueFrom(healthFacilityTypeApi.get(id)),
    });

  return {
    lists,
    list,
    detail,
  };
}
