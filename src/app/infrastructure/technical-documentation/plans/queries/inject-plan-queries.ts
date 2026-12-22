import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { PlanApiService } from '../services/plan-api-service';
import { PlanQueryParams } from '../types/plan-types';
import { planKeys } from './plan-keys';

export function injectPlanQueries() {
  const planApi = inject(PlanApiService);

  const list = (healthFacilityId: string, filters: PlanQueryParams) =>
    queryOptions({
      queryKey: planKeys.list(healthFacilityId, filters),
      queryFn: () => firstValueFrom(planApi.getAll(healthFacilityId, filters)),
    });

  return { list };
}
