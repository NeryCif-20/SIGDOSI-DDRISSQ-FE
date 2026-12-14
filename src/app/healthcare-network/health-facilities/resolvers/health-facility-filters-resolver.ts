import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { injectHealthFacilityQueries } from '../queries/inject-health-facility-queries';
import { HealthFacilityFiltersResponse } from '../types/health-facility-types';

export const healthFacilityFiltersResolver: ResolveFn<
  HealthFacilityFiltersResponse | RedirectCommand
> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const healthFacilityQueries = injectHealthFacilityQueries();
  const router = inject(Router);
  try {
    return await queryClient.query(healthFacilityQueries.filters());
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
