import { inject } from '@angular/core';
import { PermissionApiService } from '../services/permission-api-service';
import { queryOptions } from '@tanstack/angular-query';
import { permissionKeys } from './permission-keys';
import { firstValueFrom } from 'rxjs';
import { PermissionQueryParams } from '../types/permission-types';

export function injectPermissionQueries() {
  const permissionApi = inject(PermissionApiService);

  const lists = () =>
    queryOptions({
      queryKey: permissionKeys.lists(),
      queryFn: () => firstValueFrom(permissionApi.getAll()),
    });

  const list = (filters: PermissionQueryParams) =>
    queryOptions({
      queryKey: permissionKeys.list(filters),
      queryFn: () => firstValueFrom(permissionApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: permissionKeys.detail(id),
      queryFn: () => firstValueFrom(permissionApi.get(id)),
    });

  return {
    lists,
    list,
    detail,
  };
}
