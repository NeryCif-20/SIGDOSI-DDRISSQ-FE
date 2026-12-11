import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Paged } from '../../../shared/types/pagination-types';
import { Riss } from '../types/riss-types';
import { inject } from '@angular/core';
import { QueryClient } from '@tanstack/angular-query';
import { injectRissQueries } from '../queries/inject-riss-queries';

export const rissResolver: ResolveFn<Paged<Riss> | RedirectCommand> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const rissQueries = injectRissQueries();
  const router = inject(Router);
  try {
    return await queryClient.query(rissQueries.lists());
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
