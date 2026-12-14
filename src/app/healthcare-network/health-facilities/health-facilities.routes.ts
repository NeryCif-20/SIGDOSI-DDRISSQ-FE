import { Routes } from '@angular/router';
import { healthFacilityTypesResolver } from '../health-facility-types/resolvers/health-facility-types-resolver';
import { healthFacilityFiltersResolver } from './resolvers/health-facility-filters-resolver';
import { healthFacilityResolver } from './resolvers/health-facility-resolver';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    resolve: {
      types: healthFacilityTypesResolver,
      filters: healthFacilityFiltersResolver,
    },
    loadComponent: () => import('./pages/health-facilities-page/health-facilities-page'),
  },
  {
    path: ':id',
    title: 'Detalle',
    resolve: { healthFacility: healthFacilityResolver },
    loadComponent: () => import('./pages/health-facility-detail-page/health-facility-detail-page'),
  },
];

export default routes;
