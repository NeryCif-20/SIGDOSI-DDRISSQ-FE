import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { User } from '../types/user-types';
import { UUID_V7_PATTERN } from '../../../shared/validations/patterns';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { injectUserQueries } from '../queries/inject-user-queries';
import { AuthService } from '../../auth/services/auth-service';

export const userResolver: ResolveFn<User | RedirectCommand> = async (route, state) => {
  const authService = inject(AuthService);
  const userQueries = injectUserQueries();
  const router = inject(Router);
  const queryClient = inject(QueryClient);
  const id = route.paramMap.get('id');
  if (id && !UUID_V7_PATTERN.test(id)) {
    return new RedirectCommand(router.createUrlTree(['/users']));
  }
  try {
    return !id ? authService.user()! : await queryClient.query(userQueries.detail(id));
  } catch (error: unknown) {
    if (error instanceof HttpErrorResponse && error.status === HttpStatusCode.NotFound) {
      return new RedirectCommand(router.createUrlTree(['/users']));
    }
    return new RedirectCommand(
      router.createUrlTree(['/error'], { queryParams: { url: state.url } }),
    );
  }
};
