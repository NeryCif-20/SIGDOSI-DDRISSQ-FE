import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { DmsApiService } from '../services/dms-api-service';
import { DmsQueryParams } from '../types/dms-types';
import { dmsKeys } from './dms-keys';

export function injectDmsQueries() {
  const dmsApi = inject(DmsApiService);

  const lists = () =>
    queryOptions({
      queryKey: dmsKeys.lists(),
      queryFn: () => firstValueFrom(dmsApi.getAll()),
    });

  const list = (filters: DmsQueryParams) =>
    queryOptions({
      queryKey: dmsKeys.list(filters),
      queryFn: () => firstValueFrom(dmsApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: dmsKeys.detail(id),
      queryFn: () => firstValueFrom(dmsApi.get(id)),
    });

  return {
    lists,
    list,
    detail,
  };
}
