import { inject } from '@angular/core';
import { QueryExecuteOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { Page } from '../../../shared/types/pagination-types';
import { UserApiService } from '../services/user-api-service';
import { User, UserQueryParams } from '../types/user-types';
import { userKeys } from './user-keys';

export function injectUserQueries() {
  const userApi = inject(UserApiService);

  const list = (filters: UserQueryParams): QueryExecuteOptions<Page<User>> => ({
    queryKey: userKeys.list(filters),
    queryFn: () => firstValueFrom(userApi.getAll(filters)),
  });

  const detail = (id: string): QueryExecuteOptions<User> => ({
    queryKey: userKeys.detail(id),
    queryFn: () => firstValueFrom(userApi.get(id)),
  });

  return {
    list,
    detail,
  };
}
