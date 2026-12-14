import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { injectDmsQueries } from '../queries/inject-dms-queries';
import { QueryClient } from '@tanstack/angular-query';

export const dmsResolver: ResolveFn<string[] | RedirectCommand> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const dmsQueries = injectDmsQueries();
  const router = inject(Router);
  try {
    return await queryClient.query({
      ...dmsQueries.lists(),
      select: ({ content }) => content.map((dms) => dms.id),
    });
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
