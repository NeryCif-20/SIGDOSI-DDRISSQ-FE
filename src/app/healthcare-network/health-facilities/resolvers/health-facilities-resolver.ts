import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { injectHealthFacilityQueries } from '../queries/inject-health-facility-queries';
import { HealthFacility } from '../types/health-facility-types';

export const healthFacilitiesResolver: ResolveFn<HealthFacility[] | RedirectCommand> = async (
  _,
  state,
) => {
  const queryClient = inject(QueryClient);
  const healthFacilityQueries = injectHealthFacilityQueries();
  const router = inject(Router);
  try {
    return await queryClient.query({
      ...healthFacilityQueries.lists(),
      select: ({ content }) => content,
    });
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
