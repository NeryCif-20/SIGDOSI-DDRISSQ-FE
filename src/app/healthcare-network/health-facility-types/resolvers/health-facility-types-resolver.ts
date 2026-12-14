import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { Paged } from '../../../shared/types/pagination-types';
import { injectHealthFacilityTypeQueries } from '../queries/inject-health-facility-type-queries';
import { HealthFacilityType } from '../types/health-facility-type-types';

export const healthFacilityTypesResolver: ResolveFn<
  Paged<HealthFacilityType> | RedirectCommand
> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const healthFacilityTypeQueries = injectHealthFacilityTypeQueries();
  const router = inject(Router);
  try {
    return await queryClient.query(healthFacilityTypeQueries.lists());
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
