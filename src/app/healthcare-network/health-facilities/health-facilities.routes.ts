import { Routes } from '@angular/router';
import { communitiesResolver } from '../communities/resolvers/communities-resolver';
import { dmsResolver } from '../dms/resolvers/dms-resolver';
import { healthFacilityTypesResolver } from '../health-facility-types/resolvers/health-facility-types-resolver';
import { rissResolver } from '../riss/resolvers/riss-resolver';
import { buildingMaterialsResolver } from '../../infrastructure/catalogs/building-materials/resolvers/building-materials-resolver';
import { planTypesResolver } from '../../infrastructure/technical-documentation/plan-types/resolvers/plan-types-resolver';
import { requestFiltersResolver } from '../../infrastructure/requests/resolvers/request-filters-resolver';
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
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./pages/health-facility-detail-page/health-facility-detail-page'),
      },
      {
        path: 'facility-elements',
        title: 'Elementos',
        resolve: { buildingMaterials: buildingMaterialsResolver },
        loadComponent: () =>
          import('../../infrastructure/technical-documentation/facility-elements/pages/facility-elements-page/facility-elements-page'),
      },
      {
        path: 'plans',
        title: 'Planos',
        resolve: { planTypes: planTypesResolver },
        loadComponent: () =>
          import('../../infrastructure/technical-documentation/plans/pages/plans-page/plans-page'),
      },
      {
        path: 'requests',
        title: 'Solicitudes',
        data: { dms: [], riss: [], communities: [], healthFacilities: [] },
        resolve: { filters: requestFiltersResolver },
        loadComponent: () =>
          import('../../infrastructure/requests/pages/requests-page/requests-page'),
      },
    ],
  },
];

export default routes;
