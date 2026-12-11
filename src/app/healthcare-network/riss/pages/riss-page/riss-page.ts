import { Component, computed, input } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query';
import { injectQueryParams } from '../../../../shared/query-params/inject-query-params';
import {
  arrayParam,
  intParam,
  stringParam,
} from '../../../../shared/query-params/query-param-codecs';
import { createEmptyPage } from '../../../../shared/utils/pagination-util';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { injectRissQueries } from '../../queries/inject-riss-queries';
import { RISS_SORT_VALUES, RissQueryParams } from '../../types/riss-types';
import { RissHeader } from './components/riss-header/riss-header';
import { RissFilters } from './components/riss-filters/riss-filters';
import { RissTable } from './components/riss-table/riss-table';
import { Paged } from '../../../../shared/types/pagination-types';
import { Dms } from '../../../dms/types/dms-types';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [RissHeader, RissFilters, RissTable, Pagination],
  selector: 'sigdosi-riss-page',
  styles: ``,
  templateUrl: './riss-page.html',
})
export default class RissPage {
  public readonly dms = input.required<Paged<Dms>>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly rissQueries = injectRissQueries();

  private readonly allowedDms = computed(() => this.dms().content.map((dms) => dms.id));

  private readonly queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    dms: arrayParam({ defaultValue: [], allowedValues: () => this.allowedDms() }),
    sort: arrayParam({ defaultValue: [], allowedValues: RISS_SORT_VALUES }),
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
      ...this.rissQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  protected onFiltersChange({ page, ...filters }: RissQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.patch({ search: '', dms: [], page: DEFAULT_PAGE });
  }
}
