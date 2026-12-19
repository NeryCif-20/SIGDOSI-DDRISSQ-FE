import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { injectBuildingMaterialQueries } from '../queries/inject-building-material-queries';

export const buildingMaterialsResolver: ResolveFn<string[] | RedirectCommand> = async (
  _,
  state,
) => {
  const queryClient = inject(QueryClient);
  const buildingMaterialQueries = injectBuildingMaterialQueries();
  const router = inject(Router);
  try {
    return await queryClient.query({
      ...buildingMaterialQueries.lists(),
      select: ({ content }) => content.map((buildingMaterial) => buildingMaterial.id),
    });
  } catch {
    return new RedirectCommand(
      router.createUrlTree(['/error'], {
        queryParams: { url: state.url },
      }),
    );
  }
};
