import { Component, input } from '@angular/core';
import { UsersHeader } from './components/users-header/users-header';
import { UsersFilters } from './components/users-filters/users-filters';
import { UserQueryParams } from '../../types/user-types';
import { injectQuery } from '@tanstack/angular-query';
import { createEmptyPage } from '../../../../shared/utils/pagination-util';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { UsersTable } from './components/users-table/users-table';
import { injectUserQueries } from '../../queries/inject-user-queries';
import { injectUserQueryParams } from '../../query-params/inject-user-query-params';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [UsersHeader, UsersFilters, Pagination, UsersTable],
  selector: 'sigdosi-users-page',
  styles: ``,
  templateUrl: './users-page.html',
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

  protected readonly query = injectQuery(() => {
    const filters = { ...this.filters() };
    return {
      ...this.userQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  protected onFiltersChange({ page, ...filters }: UserQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
