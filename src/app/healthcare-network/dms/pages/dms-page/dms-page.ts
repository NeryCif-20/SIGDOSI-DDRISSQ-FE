import { Component, computed } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query';
import { injectQueryParams } from '../../../../shared/query-params/inject-query-params';
import {
  arrayParam,
  intParam,
  stringParam,
} from '../../../../shared/query-params/query-param-codecs';
import { createEmptyPage } from '../../../../shared/utils/pagination-util';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { injectDmsQueries } from '../../queries/inject-dms-queries';
import { DMS_SORT_VALUES, DmsQueryParams } from '../../types/dms-types';
import { DmsHeader } from './components/dms-header/dms-header';
import { DmsFilters } from './components/dms-filters/dms-filters';
import { DmsTable } from './components/dms-table/dms-table';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [DmsHeader, DmsFilters, DmsTable, Pagination],
  selector: 'sigdosi-dms-page',
  styles: ``,
  templateUrl: './dms-page.html',
})
export default class DmsPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly dmsQueries = injectDmsQueries();

  private readonly queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    sort: arrayParam({ defaultValue: [], allowedValues: DMS_SORT_VALUES }),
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
      ...this.dmsQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  protected onFiltersChange({ page, ...filters }: DmsQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.patch({ search: '', page: DEFAULT_PAGE });
  }
}
