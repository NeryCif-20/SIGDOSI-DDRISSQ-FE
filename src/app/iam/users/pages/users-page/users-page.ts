import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { UsersHeader } from './components/users-header/users-header';
import { UsersFilters } from './components/users-filters/users-filters';
import { UserQueryParams } from '../../types/user-types';
import { injectQuery } from '@tanstack/angular-query';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { UsersTable } from './components/users-table/users-table';
import { injectUserQueries } from '../../queries/inject-user-queries';
import { injectUserQueryParams } from '../../query-params/inject-user-query-params';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [
    UsersHeader,
    UsersFilters,
    Pagination,
    UsersTable,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-users-page',
  styles: ``,
  templateUrl: './users-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export class UsersPage {
  public readonly roles = input.required<string[]>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly userQueries = injectUserQueries();

  private readonly queryParams = injectUserQueryParams({
    roles: this.roles,
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => this.userQueries.list({ ...this.filters() }));

  protected onFiltersChange({ page, ...filters }: UserQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
