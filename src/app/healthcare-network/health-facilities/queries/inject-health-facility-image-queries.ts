import { inject } from '@angular/core';
import { queryOptions } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { HealthFacilityImageApiService } from '../services/health-facility-image-api-service';
import { healthFacilityImageKeys } from './health-facility-image-keys';

export function injectHealthFacilityImageQueries() {
  const healthFacilityImageApi = inject(HealthFacilityImageApiService);

  const list = (healthFacilityId: string) =>
    queryOptions({
      queryKey: healthFacilityImageKeys.list(healthFacilityId),
      queryFn: () => firstValueFrom(healthFacilityImageApi.getAll(healthFacilityId)),
    });

  return { list };
}
