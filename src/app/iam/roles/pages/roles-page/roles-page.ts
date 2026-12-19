import { Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { RolesHeader } from './components/roles-header/roles-header';
import { RolesFilters } from './components/roles-filters/roles-filters';
import { RolesTable } from './components/roles-table/roles-table';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { injectQuery } from '@tanstack/angular-query';
import { Paged } from '../../../../shared/types/pagination-types';
import { Permission } from '../../../permissions/types/permission-types';
import { RoleQueryParams } from '../../types/role-types';
import { injectRoleQueries } from '../../queries/inject-role-queries';
import { injectRoleQueryParams } from '../../query-params/inject-role-query-params';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [
    RolesHeader,
    RolesFilters,
    RolesTable,
    Pagination,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-roles-page',
  styles: ``,
  templateUrl: './roles-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export default class RolesPage {
  public readonly permissions = input.required<Paged<Permission>>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly roleQueries = injectRoleQueries();

  private readonly allowedPermissions = computed(() =>
    this.permissions().content.map((permission) => permission.id),
  );

  private readonly queryParams = injectRoleQueryParams({
    permissions: this.allowedPermissions,
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => this.roleQueries.list({ ...this.filters() }));

  protected onFiltersChange({ page, ...filters }: RoleQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
