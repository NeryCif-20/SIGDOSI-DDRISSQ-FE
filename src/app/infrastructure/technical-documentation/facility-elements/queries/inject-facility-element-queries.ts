import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { FacilityElementApiService } from '../services/facility-element-api-service';
import { FacilityElementQueryParams } from '../types/facility-element-types';
import { facilityElementKeys } from './facility-element-keys';

export function injectFacilityElementQueries() {
  const facilityElementApi = inject(FacilityElementApiService);

  const list = (healthFacilityId: string, filters: FacilityElementQueryParams) =>
    queryOptions({
      queryKey: facilityElementKeys.list(healthFacilityId, filters),
      queryFn: () => firstValueFrom(facilityElementApi.getAll(healthFacilityId, filters)),
    });

  return { list };
}
