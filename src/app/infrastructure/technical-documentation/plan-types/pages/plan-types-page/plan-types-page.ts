import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { injectQuery } from '@tanstack/angular-query';
import { Pagination } from '../../../../../shared/components/pagination/pagination';
import { injectPlanTypeQueries } from '../../queries/inject-plan-type-queries';
import { injectPlanTypeQueryParams } from '../../query-params/inject-plan-type-query-params';
import { PlanTypeQueryParams } from '../../types/plan-type-types';
import { PlanTypesHeader } from './components/plan-types-header/plan-types-header';
import { PlanTypesFilters } from './components/plan-types-filters/plan-types-filters';
import { PlanTypesTable } from './components/plan-types-table/plan-types-table';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [
    PlanTypesHeader,
    PlanTypesFilters,
    PlanTypesTable,
    Pagination,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-plan-types-page',
  templateUrl: './plan-types-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export default class PlanTypesPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly planTypeQueries = injectPlanTypeQueries();

  private readonly queryParams = injectPlanTypeQueryParams({
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => this.planTypeQueries.list({ ...this.filters() }));

  protected onFiltersChange({ page, ...filters }: PlanTypeQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
