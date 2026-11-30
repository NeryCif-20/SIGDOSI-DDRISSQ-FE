import { inject } from '@angular/core';
import { CanMatchFn, RedirectCommand, Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth-service';

export const redirectToOwnProfileGuard: CanMatchFn = (route, segments) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const id = segments[0]?.path;
  if (id && id === authService.user()?.id) {
    return new RedirectCommand(router.createUrlTree(['/users', 'me']), {
      replaceUrl: true,
    });
  }
  return true;
};
