import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { injectPlanTypeQueries } from '../queries/inject-plan-type-queries';

export const planTypesResolver: ResolveFn<string[] | RedirectCommand> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const planTypeQueries = injectPlanTypeQueries();
  const router = inject(Router);
  try {
    return await queryClient.query({
      ...planTypeQueries.lists(),
      select: ({ content }) => content.map((planType) => planType.id),
    });
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
