import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { injectCommunityQueries } from '../queries/inject-community-queries';
import { CommunityFiltersResponse } from '../types/community-types';

export const communityFiltersResolver: ResolveFn<
  CommunityFiltersResponse | RedirectCommand
> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const communityQueries = injectCommunityQueries();
  const router = inject(Router);
  try {
    return await queryClient.query(communityQueries.filters());
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
