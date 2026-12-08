import { computed, inject, Service, signal } from '@angular/core';
import { AuthApiService } from './auth-api-service';
import { AuthResponse, LoginData, SetupPasswordData } from '../types/auth-types';
import { catchError, finalize, from, map, Observable, switchMap, throwError } from 'rxjs';
import { injectQuery, QueryClient } from '@tanstack/angular-query';
import { injectUserQueries } from '../../users/queries/inject-user-queries';

type AuthStatus = 'CHECKING' | 'AUTHENTICATED' | 'NOT_AUTHENTICATED';

interface AuthContext {
  status: AuthStatus;
  accessToken: string | null;
}

@Service()
export class AuthService {
  private readonly queryClient = inject(QueryClient);
  private readonly authApiService = inject(AuthApiService);
  private readonly userQueries = injectUserQueries();

  private readonly context = signal<AuthContext>({
    status: 'CHECKING',
    accessToken: null,
  });

  public readonly status = computed(() => this.context().status);
  public readonly accessToken = computed(() => this.context().accessToken);

  public readonly userQuery = injectQuery(() => ({
    ...this.userQueries.me(),
    enabled: this.status() === 'AUTHENTICATED',
  }));

  public readonly user = computed(() => this.userQuery.data() ?? null);

  private authenticate(request$: Observable<AuthResponse>) {
    return request$.pipe(
      switchMap(({ accessToken }) => {
        this.context.update((context) => ({ ...context, accessToken }));
        return from(
          this.queryClient.query({
            ...this.userQueries.me(),
            staleTime: 0,
          }),
        );
      }),
      map(() => {
        this.context.update((context) => ({ ...context, status: 'AUTHENTICATED' }));
        return true;
      }),
      catchError((error) => this.logout().pipe(switchMap(() => throwError(() => error)))),
    );
  }

  public login(data: LoginData) {
    return this.authenticate(this.authApiService.login(data));
  }

  public setupPassword(data: SetupPasswordData) {
    return this.authenticate(this.authApiService.setupPassword(data));
  }

  public refresh() {
    return this.authenticate(this.authApiService.refresh());
  }

  public logout() {
    return this.authApiService.logout().pipe(
      finalize(() => {
        this.context.set({ status: 'NOT_AUTHENTICATED', accessToken: null });
        this.queryClient.clear();
      }),
    );
  }
}
