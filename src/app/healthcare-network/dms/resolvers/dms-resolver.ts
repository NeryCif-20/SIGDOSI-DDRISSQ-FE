import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { injectDmsQueries } from '../queries/inject-dms-queries';
import { QueryClient } from '@tanstack/angular-query';
import { Paged } from '../../../shared/types/pagination-types';
import { Dms } from '../types/dms-types';

export const dmsResolver: ResolveFn<Paged<Dms> | RedirectCommand> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const dmsQueries = injectDmsQueries();
  const router = inject(Router);
  try {
    return await queryClient.query(dmsQueries.lists());
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
