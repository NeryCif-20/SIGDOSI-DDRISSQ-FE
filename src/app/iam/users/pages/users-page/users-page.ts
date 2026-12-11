import { Component, computed, input } from '@angular/core';
import { UsersHeader } from './components/users-header/users-header';
import { UsersFilters } from './components/users-filters/users-filters';
import { injectQueryParams } from '../../../../shared/query-params/inject-query-params';
import { USER_SORT_VALUES, USER_STATUSES, UserQueryParams } from '../../types/user-types';
import { injectQuery } from '@tanstack/angular-query';
import { createEmptyPage } from '../../../../shared/utils/pagination-util';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import {
  stringParam,
  arrayParam,
  intParam,
} from '../../../../shared/query-params/query-param-codecs';
import { Paged } from '../../../../shared/types/pagination-types';
import { Role } from '../../../roles/types/role-types';
import { UsersTable } from './components/users-table/users-table';
import { injectUserQueries } from '../../queries/inject-user-queries';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [UsersHeader, UsersFilters, Pagination, UsersTable],
  selector: 'sigdosi-users-page',
  styles: ``,
  templateUrl: './users-page.html',
})
export class UsersPage {
  public readonly roles = input.required<Paged<Role>>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly userQueries = injectUserQueries();

  private readonly allowedRoles = computed(() => this.roles().content.map((role) => role.id));

  private readonly queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    statuses: arrayParam({ defaultValue: [], allowedValues: USER_STATUSES }),
    sort: arrayParam({ defaultValue: [], allowedValues: USER_SORT_VALUES }),
    roles: arrayParam({ defaultValue: [], allowedValues: () => this.allowedRoles() }),
    page: intParam({ min: DEFAULT_PAGE, defaultValue: DEFAULT_PAGE }),
    size: intParam({
      min: this.pageSizes[0],
      max: this.pageSizes.at(-1),
      defaultValue: this.pageSizes[0],
    }),
  });

  protected readonly filters = computed(() => this.queryParams.state());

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
    this.queryParams.patch({ search: '', statuses: [], roles: [], page: DEFAULT_PAGE });
  }
}
