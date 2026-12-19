import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { injectQuery } from '@tanstack/angular-query';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { injectHealthFacilityTypeQueries } from '../../queries/inject-health-facility-type-queries';
import { injectHealthFacilityTypeQueryParams } from '../../query-params/inject-health-facility-type-query-params';
import { HealthFacilityTypeQueryParams } from '../../types/health-facility-type-types';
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
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-health-facility-types-page',
  styles: ``,
  templateUrl: './health-facility-types-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export default class HealthFacilityTypesPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly healthFacilityTypeQueries = injectHealthFacilityTypeQueries();

  private readonly queryParams = injectHealthFacilityTypeQueryParams({
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() =>
    this.healthFacilityTypeQueries.list({ ...this.filters() }),
  );

  protected onFiltersChange({ page, ...filters }: HealthFacilityTypeQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
