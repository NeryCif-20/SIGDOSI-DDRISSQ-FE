import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { RissApiService } from '../services/riss-api-service';
import { RissQueryParams } from '../types/riss-types';
import { rissKeys } from './riss-keys';

export function injectRissQueries() {
  const rissApi = inject(RissApiService);

  const lists = () =>
    queryOptions({
      queryKey: rissKeys.lists(),
      queryFn: () => firstValueFrom(rissApi.getAll()),
    });

  const list = (filters: RissQueryParams) =>
    queryOptions({
      queryKey: rissKeys.list(filters),
      queryFn: () => firstValueFrom(rissApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: rissKeys.detail(id),
      queryFn: () => firstValueFrom(rissApi.get(id)),
    });

  return {
    lists,
    list,
    detail,
  };
}
