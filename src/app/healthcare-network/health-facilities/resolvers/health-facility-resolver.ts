import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { UUID_V7_PATTERN } from '../../../shared/validations/patterns';
import { injectHealthFacilityQueries } from '../queries/inject-health-facility-queries';
import { HealthFacility } from '../types/health-facility-types';

export const healthFacilityResolver: ResolveFn<HealthFacility | RedirectCommand> = async (
  route,
  state,
) => {
  const healthFacilityQueries = injectHealthFacilityQueries();
  const router = inject(Router);
  const queryClient = inject(QueryClient);
  const id = route.paramMap.get('id');
  if (!id || !UUID_V7_PATTERN.test(id)) {
    return new RedirectCommand(router.createUrlTree(['/health-facilities']));
  }
  try {
    return await queryClient.query(healthFacilityQueries.detail(id));
  } catch (error: unknown) {
    if (error instanceof HttpErrorResponse && error.status === HttpStatusCode.NotFound) {
      return new RedirectCommand(router.createUrlTree(['/health-facilities']));
    }
    return new RedirectCommand(
      router.createUrlTree(['/error'], { queryParams: { url: state.url } }),
    );
  }
};
