import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { RoleApiService } from '../services/role-api-service';
import { RoleQueryParams } from '../types/role-types';
import { roleKeys } from './role-keys';

export function injectRoleQueries() {
  const roleApi = inject(RoleApiService);

  const lists = () =>
    queryOptions({
      queryKey: roleKeys.lists(),
      queryFn: () => firstValueFrom(roleApi.getAll()),
    });

  const list = (filters: RoleQueryParams) =>
    queryOptions({
      queryKey: roleKeys.list(filters),
      queryFn: () => firstValueFrom(roleApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: roleKeys.detail(id),
      queryFn: () => firstValueFrom(roleApi.get(id)),
    });

  return {
    lists,
    list,
    detail,
  };
}
