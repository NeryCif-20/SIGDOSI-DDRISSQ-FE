import { Component, computed } from '@angular/core';
import { PermissionsHeader } from './components/permissions-header/permissions-header';
import { PermissionsFilters } from './components/permissions-filters/permissions-filters';
import {
  PERMISSION_ACTIONS,
  PERMISSION_SORT_VALUES,
  PermissionQueryParams,
} from '../../types/permission-types';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { PermissionsTable } from './components/permissions-table/permissions-table';
import { injectQueryParams } from '../../../../shared/query-params/inject-query-params';
import { injectQuery } from '@tanstack/angular-query';
import { createEmptyPage } from '../../../../shared/utils/pagination-util';
import {
  stringParam,
  arrayParam,
  intParam,
} from '../../../../shared/query-params/query-param-codecs';
import { injectPermissionQueries } from '../../queries/inject-permission-queries';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [PermissionsHeader, PermissionsFilters, Pagination, PermissionsTable],
  selector: 'sigdosi-permissions-page',
  styles: ``,
  templateUrl: './permissions-page.html',
})
export default class PermissionsPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly permissionQueries = injectPermissionQueries();
  private readonly queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    actions: arrayParam({ defaultValue: [], allowedValues: PERMISSION_ACTIONS }),
    sort: arrayParam({ defaultValue: [], allowedValues: PERMISSION_SORT_VALUES }),
    page: intParam({ min: 1, defaultValue: DEFAULT_PAGE }),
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
      ...this.permissionQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  protected onFiltersChange({ page, ...filters }: PermissionQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.patch({ search: '', actions: [], page: DEFAULT_PAGE });
  }
}
