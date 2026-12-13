import { CommunityQueryParams } from '../types/community-types';

export const communityKeys = {
  all: ['communities'] as const,
  lists: () => [...communityKeys.all, 'list'] as const,
  list: (filters: CommunityQueryParams) => [...communityKeys.lists(), filters] as const,
  details: () => [...communityKeys.all, 'detail'] as const,
  detail: (id: string) => [...communityKeys.details(), id] as const,
  filters: () => [...communityKeys.all, 'filters'] as const,
};
