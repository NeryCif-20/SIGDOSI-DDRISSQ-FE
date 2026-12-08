import { Route, Routes } from '@angular/router';
import { UsersPage } from './pages/users-page/users-page';
import { rolesResolver } from '../roles/resolvers/roles-resolver';
import { userResolver } from './resolvers/user-resolver';
import { permissionsResolver } from '../permissions/resolvers/permissions-resolver';
import { redirectToOwnProfileGuard } from './guards/redirect-to-own-profile-guard';

const userDetailRoute: Route = {
  resolve: { user: userResolver, permissions: permissionsResolver, roles: rolesResolver },
  loadComponent: () => import('./pages/user-detail-page/user-detail-page'),
};

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    resolve: {
      roles: rolesResolver,
    },
    component: UsersPage,
  },
  {
    ...userDetailRoute,
    path: 'me',
    title: 'Mi perfil',
  },
  {
    ...userDetailRoute,
    path: ':id',
    title: 'Detalle',
    canMatch: [redirectToOwnProfileGuard],
  },
];

export default routes;
