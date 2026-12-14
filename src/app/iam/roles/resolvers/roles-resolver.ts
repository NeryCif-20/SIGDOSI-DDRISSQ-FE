import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { injectRoleQueries } from '../queries/inject-role-queries';

export const rolesResolver: ResolveFn<string[] | RedirectCommand> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const roleQueries = injectRoleQueries();
  const router = inject(Router);
  try {
    return await queryClient.query({
      ...roleQueries.lists(),
      select: ({ content }) => content.map((role) => role.id),
    });
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
