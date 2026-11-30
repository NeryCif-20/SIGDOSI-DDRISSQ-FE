import { inject } from '@angular/core';
import { QueryExecuteOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { Page } from '../../../shared/types/pagination-types';
import { RoleApiService } from '../services/role-api-service';
import { Role, RoleQueryParams } from '../types/role-types';
import { roleKeys } from './role-keys';

export function injectRoleQueries() {
  const roleApi = inject(RoleApiService);

  const lists = (): QueryExecuteOptions<Page<Role>> => ({
    queryKey: roleKeys.lists(),
    queryFn: () => firstValueFrom(roleApi.getAll()),
  });

  const list = (filters: RoleQueryParams): QueryExecuteOptions<Page<Role>> => ({
    queryKey: roleKeys.list(filters),
    queryFn: () => firstValueFrom(roleApi.getAll(filters)),
  });

  const detail = (id: string): QueryExecuteOptions<Role> => ({
    queryKey: roleKeys.detail(id),
    queryFn: () => firstValueFrom(roleApi.get(id)),
  });

  return {
    lists,
    list,
    detail,
  };
}
