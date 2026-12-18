import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { PlanTypeApiService } from '../services/plan-type-api-service';
import { PlanTypeQueryParams } from '../types/plan-type-types';
import { planTypeKeys } from './plan-type-keys';

export function injectPlanTypeQueries() {
  const planTypeApi = inject(PlanTypeApiService);

  const lists = () =>
    queryOptions({
      queryKey: planTypeKeys.lists(),
      queryFn: () => firstValueFrom(planTypeApi.getAll()),
    });

  const list = (filters: PlanTypeQueryParams) =>
    queryOptions({
      queryKey: planTypeKeys.list(filters),
      queryFn: () => firstValueFrom(planTypeApi.getAll(filters)),
    });

  const detail = (id: string) =>
    queryOptions({
      queryKey: planTypeKeys.detail(id),
      queryFn: () => firstValueFrom(planTypeApi.get(id)),
    });

  return {
    lists,
    list,
    detail,
  };
}
