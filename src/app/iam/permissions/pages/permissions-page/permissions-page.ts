import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { PermissionsHeader } from './components/permissions-header/permissions-header';
import { PermissionsFilters } from './components/permissions-filters/permissions-filters';
import { PermissionQueryParams } from '../../types/permission-types';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { PermissionsTable } from './components/permissions-table/permissions-table';
import { injectQuery } from '@tanstack/angular-query';
import { injectPermissionQueries } from '../../queries/inject-permission-queries';
import { injectPermissionQueryParams } from '../../query-params/inject-permission-query-params';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [
    PermissionsHeader,
    PermissionsFilters,
    Pagination,
    PermissionsTable,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-permissions-page',
  styles: ``,
  templateUrl: './permissions-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export default class PermissionsPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly permissionQueries = injectPermissionQueries();
  private readonly queryParams = injectPermissionQueryParams({
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => this.permissionQueries.list({ ...this.filters() }));

  protected onFiltersChange({ page, ...filters }: PermissionQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
