import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { Paged } from '../../../shared/types/pagination-types';
import { Role } from '../types/role-types';
import { injectRoleQueries } from '../queries/inject-role-queries';

export const rolesResolver: ResolveFn<Paged<Role> | RedirectCommand> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const roleQueries = injectRoleQueries();
  const router = inject(Router);
  try {
    return await queryClient.query(roleQueries.lists());
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
