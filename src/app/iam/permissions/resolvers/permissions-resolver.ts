import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { Paged } from '../../../shared/types/pagination-types';
import { Permission } from '../types/permission-types';
import { injectPermissionQueries } from '../queries/inject-permission-queries';

export const permissionsResolver: ResolveFn<Paged<Permission> | RedirectCommand> = async (
  _,
  state,
) => {
  const queryClient = inject(QueryClient);
  const permissionQueries = injectPermissionQueries();
  const router = inject(Router);
  try {
    return await queryClient.query(permissionQueries.lists());
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
