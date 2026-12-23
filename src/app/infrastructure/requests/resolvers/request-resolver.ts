import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { UUID_V7_PATTERN } from '../../../shared/validations/patterns';
import { injectRequestQueries } from '../queries/inject-request-queries';
import { Request } from '../types/request-types';

export const requestResolver: ResolveFn<Request | RedirectCommand> = async (route, state) => {
  const requestQueries = injectRequestQueries();
  const router = inject(Router);
  const queryClient = inject(QueryClient);
  const id = route.paramMap.get('id');
  if (!id || !UUID_V7_PATTERN.test(id)) {
    return new RedirectCommand(router.createUrlTree(['/requests']));
  }
  try {
    return await queryClient.query(requestQueries.detail(id));
  } catch (error: unknown) {
    if (error instanceof HttpErrorResponse && error.status === HttpStatusCode.NotFound) {
      return new RedirectCommand(router.createUrlTree(['/requests']));
    }
    return new RedirectCommand(
      router.createUrlTree(['/error'], { queryParams: { url: state.url } }),
    );
  }
};
