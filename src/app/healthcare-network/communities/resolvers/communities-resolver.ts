import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { injectCommunityQueries } from '../queries/inject-community-queries';
import { Community } from '../types/community-types';

export const communitiesResolver: ResolveFn<Community[] | RedirectCommand> = async (_, state) => {
  const queryClient = inject(QueryClient);
  const communityQueries = injectCommunityQueries();
  const router = inject(Router);
  try {
    return await queryClient.query({
      ...communityQueries.lists(),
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
