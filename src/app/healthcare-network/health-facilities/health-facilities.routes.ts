import { Routes } from '@angular/router';
import { communitiesResolver } from '../communities/resolvers/communities-resolver';
import { dmsResolver } from '../dms/resolvers/dms-resolver';
import { healthFacilityTypesResolver } from '../health-facility-types/resolvers/health-facility-types-resolver';
import { rissResolver } from '../riss/resolvers/riss-resolver';
import { healthFacilityFiltersResolver } from './resolvers/health-facility-filters-resolver';
import { healthFacilityResolver } from './resolvers/health-facility-resolver';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    resolve: {
      dms: dmsResolver,
      riss: rissResolver,
      communities: communitiesResolver,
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
