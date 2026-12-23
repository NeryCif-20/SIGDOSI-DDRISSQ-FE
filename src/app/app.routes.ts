import { Routes } from '@angular/router';
import { MainLayout } from './shared/layouts/main-layout/main-layout';
import { authGuard } from './core/guards/auth-guard';
import { publicGuard } from './core/guards/public-guard';
import { permissionsResolver } from './iam/permissions/resolvers/permissions-resolver';
import { dmsResolver } from './healthcare-network/dms/resolvers/dms-resolver';
import { rissResolver } from './healthcare-network/riss/resolvers/riss-resolver';
import { communityFiltersResolver } from './healthcare-network/communities/resolvers/community-filters-resolver';

export const routes: Routes = [
  {
    path: 'auth',
    title: 'Auth',
    canMatch: [publicGuard],
    loadChildren: () => import('./iam/auth/auth.routes'),
  },
  {
    path: 'error',
    title: 'Error',
    loadChildren: () => import('./error/error.routes'),
  },
  {
    path: '',
    component: MainLayout,
    canMatch: [authGuard],
    children: [
      {
        path: 'permissions',
        title: 'Permisos',
        loadComponent: () => import('./iam/permissions/pages/permissions-page/permissions-page'),
      },
      {
        path: 'roles',
        title: 'Roles',
        resolve: {
          permissions: permissionsResolver,
        },
        loadComponent: () => import('./iam/roles/pages/roles-page/roles-page'),
      },
      {
        path: 'communities',
        title: 'Comunidades',
        resolve: {
          dms: dmsResolver,
          riss: rissResolver,
          filters: communityFiltersResolver,
        },
        loadComponent: () =>
          import('./healthcare-network/communities/pages/communities-page/communities-page'),
      },
      {
        path: 'dms',
        title: 'DMS',
        loadComponent: () => import('./healthcare-network/dms/pages/dms-page/dms-page'),
      },
      {
        path: 'health-facility-types',
        title: 'Tipos de establecimiento',
        loadComponent: () =>
          import('./healthcare-network/health-facility-types/pages/health-facility-types-page/health-facility-types-page'),
      },
      {
        path: 'building-elements',
        title: 'Elementos de construcción',
        loadComponent: () =>
          import('./infrastructure/catalogs/building-elements/pages/building-elements-page/building-elements-page'),
      },
      {
        path: 'building-materials',
        title: 'Materiales de construcción',
        loadComponent: () =>
          import('./infrastructure/catalogs/building-materials/pages/building-materials-page/building-materials-page'),
      },
      {
        path: 'plan-types',
        title: 'Tipos de plano',
        loadComponent: () =>
          import('./infrastructure/technical-documentation/plan-types/pages/plan-types-page/plan-types-page'),
      },
      {
        path: 'health-facilities',
        title: 'Establecimientos de salud',
        loadChildren: () =>
          import('./healthcare-network/health-facilities/health-facilities.routes'),
      },
      {
        path: 'requests',
        title: 'Solicitudes',
        loadChildren: () => import('./infrastructure/requests/requests.routes'),
      },
      {
        path: 'riss',
        title: 'RISS',
        resolve: {
          dms: dmsResolver,
        },
        loadComponent: () => import('./healthcare-network/riss/pages/riss-page/riss-page'),
      },
      {
        path: 'users',
        title: 'Usuarios',
        loadChildren: () => import('./iam/users/users.routes'),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '/error/404',
  },
];
