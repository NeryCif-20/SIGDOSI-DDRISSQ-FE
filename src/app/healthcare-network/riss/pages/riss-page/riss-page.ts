import { Component, input } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query';
import { createEmptyPage } from '../../../../shared/utils/pagination-util';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { injectRissQueries } from '../../queries/inject-riss-queries';
import { injectRissQueryParams } from '../../query-params/inject-riss-query-params';
import { RissQueryParams } from '../../types/riss-types';
import { RissHeader } from './components/riss-header/riss-header';
import { RissFilters } from './components/riss-filters/riss-filters';
import { RissTable } from './components/riss-table/riss-table';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [RissHeader, RissFilters, RissTable, Pagination],
  selector: 'sigdosi-riss-page',
  styles: ``,
  templateUrl: './riss-page.html',
})
export default class RissPage {
  public readonly dms = input.required<string[]>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly rissQueries = injectRissQueries();

  private readonly queryParams = injectRissQueryParams({
    dms: this.dms,
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => {
    const filters = { ...this.filters() };
    return {
      ...this.rissQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  protected onFiltersChange({ page, ...filters }: RissQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
