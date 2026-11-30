import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withDisabledInitialNavigation,
} from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { addWithCredentialsInterceptor } from './core/interceptors/add-with-credentials-interceptor';
import { httpErrorInterceptor } from './core/interceptors/http-error-interceptor';
import { addAccessTokenInterceptor } from './core/interceptors/add-access-token-interceptor';
import { refreshTokenInterceptor } from './core/interceptors/refresh-token-interceptor';
import { provideSpartanHlm } from '@spartan-ng/helm/utils';
import { keepPreviousData, provideTanStackQuery, QueryClient } from '@tanstack/angular-query';
import { withDevtools } from '@tanstack/angular-query-devtools';
import { provideEnvironmentNgxMask } from 'ngx-mask';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withDisabledInitialNavigation()),
    provideHttpClient(
      withInterceptors([
        addWithCredentialsInterceptor,
        addAccessTokenInterceptor,
        refreshTokenInterceptor,
        httpErrorInterceptor,
      ]),
    ),
    provideSpartanHlm(),
    provideEnvironmentNgxMask(),
    provideTanStackQuery(
      () =>
        new QueryClient({
          defaultOptions: {
            queries: {
              staleTime: 1000 * 60 * 5,
              placeholderData: keepPreviousData,
              retry: 1,
            },
          },
        }),
      withDevtools(),
    ),
  ],
};
