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
import { injectHealthFacilityTypeQueries } from '../../queries/inject-health-facility-type-queries';
import {
  HEALTH_FACILITY_TYPE_SORT_VALUES,
  HealthFacilityTypeQueryParams,
} from '../../types/health-facility-type-types';
import { HealthFacilityTypesHeader } from './components/health-facility-types-header/health-facility-types-header';
import { HealthFacilityTypesFilters } from './components/health-facility-types-filters/health-facility-types-filters';
import { HealthFacilityTypesTable } from './components/health-facility-types-table/health-facility-types-table';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [
    HealthFacilityTypesHeader,
    HealthFacilityTypesFilters,
    HealthFacilityTypesTable,
    Pagination,
  ],
  selector: 'sigdosi-health-facility-types-page',
  styles: ``,
  templateUrl: './health-facility-types-page.html',
})
export default class HealthFacilityTypesPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly healthFacilityTypeQueries = injectHealthFacilityTypeQueries();

  private readonly queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    sort: arrayParam({ defaultValue: [], allowedValues: HEALTH_FACILITY_TYPE_SORT_VALUES }),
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
      ...this.healthFacilityTypeQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  protected onFiltersChange({ page, ...filters }: HealthFacilityTypeQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.patch({ search: '', page: DEFAULT_PAGE });
  }
}
