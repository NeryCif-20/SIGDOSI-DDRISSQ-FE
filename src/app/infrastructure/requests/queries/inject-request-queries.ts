import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { RequestApiService } from '../services/request-api-service';
import { REQUEST_SORT_VALUES, RequestQueryParams } from '../types/request-types';
import { requestKeys } from './request-keys';

export function injectRequestQueries() {
  const requestApi = inject(RequestApiService);

  const list = (healthFacilityId: string | undefined, filters: RequestQueryParams) =>
    queryOptions({
      queryKey: requestKeys.list(healthFacilityId, filters),
      queryFn: () =>
        firstValueFrom(requestApi.getAll({ ...filters, sort: [...REQUEST_SORT_VALUES] })),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: requestKeys.detail(id),
      queryFn: () => firstValueFrom(requestApi.get(id)),
    });

  const filters = () =>
    queryOptions({
      queryKey: requestKeys.filters(),
      queryFn: () => firstValueFrom(requestApi.getFilters()),
    });

  return { list, detail, filters };
}
