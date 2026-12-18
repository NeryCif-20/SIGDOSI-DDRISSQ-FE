import { PlanTypeQueryParams } from '../types/plan-type-types';

export const planTypeKeys = {
  all: ['planType'] as const,
  lists: () => [...planTypeKeys.all, 'list'] as const,
  list: (filters: PlanTypeQueryParams) => [...planTypeKeys.lists(), filters] as const,
  details: () => [...planTypeKeys.all, 'detail'] as const,
  detail: (id: string) => [...planTypeKeys.details(), id] as const,
};
