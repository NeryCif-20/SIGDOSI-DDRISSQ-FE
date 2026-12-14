import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { QueryClient } from '@tanstack/angular-query';
import { injectRissQueries } from '../queries/inject-riss-queries';
import { Riss } from '../types/riss-types';

export const rissResolver: ResolveFn<Riss[] | RedirectCommand> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const rissQueries = injectRissQueries();
  const router = inject(Router);
  try {
    return await queryClient.query({
      ...rissQueries.lists(),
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
