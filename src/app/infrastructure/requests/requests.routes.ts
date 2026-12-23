import { Routes } from '@angular/router';
import { communitiesResolver } from '../../healthcare-network/communities/resolvers/communities-resolver';
import { dmsResolver } from '../../healthcare-network/dms/resolvers/dms-resolver';
import { healthFacilitiesResolver } from '../../healthcare-network/health-facilities/resolvers/health-facilities-resolver';
import { rissResolver } from '../../healthcare-network/riss/resolvers/riss-resolver';
import { requestFiltersResolver } from './resolvers/request-filters-resolver';
import { requestResolver } from './resolvers/request-resolver';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    data: { healthFacility: undefined },
    resolve: {
      dms: dmsResolver,
      riss: rissResolver,
      communities: communitiesResolver,
      healthFacilities: healthFacilitiesResolver,
      filters: requestFiltersResolver,
    },
    loadComponent: () => import('./pages/requests-page/requests-page'),
  },
  {
    path: ':id',
    title: 'Detalle',
    resolve: { request: requestResolver },
    loadComponent: () => import('./pages/request-detail-page/request-detail-page'),
  },
];

export default routes;
