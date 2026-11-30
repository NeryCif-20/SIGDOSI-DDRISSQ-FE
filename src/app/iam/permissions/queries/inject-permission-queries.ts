import { inject } from '@angular/core';
import { PermissionApiService } from '../services/permission-api-service';
import { QueryExecuteOptions } from '@tanstack/angular-query';
import { permissionKeys } from './permission-keys';
import { firstValueFrom } from 'rxjs';
import { Permission, PermissionQueryParams } from '../types/permission-types';
import { Page } from '../../../shared/types/pagination-types';

export function injectPermissionQueries() {
  const permissionApi = inject(PermissionApiService);

  const lists = (): QueryExecuteOptions<Page<Permission>> => ({
    queryKey: permissionKeys.lists(),
    queryFn: () => firstValueFrom(permissionApi.getAll()),
  });

  const list = (filters: PermissionQueryParams): QueryExecuteOptions<Page<Permission>> => ({
    queryKey: permissionKeys.list(filters),
    queryFn: () => firstValueFrom(permissionApi.getAll(filters)),
  });

  const detail = (id: string): QueryExecuteOptions<Permission> => ({
    queryKey: permissionKeys.detail(id),
    queryFn: () => firstValueFrom(permissionApi.get(id)),
  });

  return {
    lists,
    list,
    detail,
  };
}
