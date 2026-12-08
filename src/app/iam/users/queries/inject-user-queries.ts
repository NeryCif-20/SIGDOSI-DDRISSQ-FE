import { inject } from '@angular/core';
import { queryOptions, skipToken } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { UserApiService } from '../services/user-api-service';
import { UserQueryParams } from '../types/user-types';
import { userKeys } from './user-keys';

export function injectUserQueries() {
  const userApi = inject(UserApiService);

  const list = (filters: UserQueryParams) =>
    queryOptions({
      queryKey: userKeys.list(filters),
      queryFn: () => firstValueFrom(userApi.getAll(filters)),
    });

  const detail = (id?: string) =>
    queryOptions({
      queryKey: id ? userKeys.detail(id) : userKeys.detailDisabled(),
      queryFn: id ? () => firstValueFrom(userApi.get(id)) : skipToken,
    });

  const me = () =>
    queryOptions({
      queryKey: userKeys.detail('me'),
      queryFn: () => firstValueFrom(userApi.getMe()),
    });

  return {
    list,
    detail,
    me,
  };
}
