import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { CommunityApiService } from '../services/community-api-service';
import { CommunityQueryParams } from '../types/community-types';
import { communityKeys } from './community-keys';

export function injectCommunityQueries() {
  const communityApi = inject(CommunityApiService);

  const lists = () =>
    queryOptions({
      queryKey: communityKeys.lists(),
      queryFn: () => firstValueFrom(communityApi.getAll()),
    });

  const list = (filters: CommunityQueryParams) =>
    queryOptions({
      queryKey: communityKeys.list(filters),
      queryFn: () => firstValueFrom(communityApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: communityKeys.detail(id),
      queryFn: () => firstValueFrom(communityApi.get(id)),
    });

  const filters = () =>
    queryOptions({
      queryKey: communityKeys.filters(),
      queryFn: () => firstValueFrom(communityApi.getFilters()),
    });

  return {
    lists,
    list,
    detail,
    filters,
  };
}
