import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { injectRequestQueries } from '../queries/inject-request-queries';
import { RequestFiltersResponse } from '../types/request-types';

export const requestFiltersResolver: ResolveFn<RequestFiltersResponse | RedirectCommand> = async (
  _,
  state,
) => {
  const queryClient = inject(QueryClient);
  const requestQueries = injectRequestQueries();
  const router = inject(Router);
  try {
    return await queryClient.query(requestQueries.filters());
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
