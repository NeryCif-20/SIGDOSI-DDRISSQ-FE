import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFileText, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { injectQuery } from '@tanstack/angular-query';
import { injectPlanQueries } from '../../queries/inject-plan-queries';
import { injectPlanQueryParams } from '../../query-params/inject-plan-query-params';
import { PlanQueryParams } from '../../types/plan-types';
import { PlansFilters } from './components/plans-filters/plans-filters';
import { PlansHeader } from './components/plans-header/plans-header';
import { PlansList } from './components/plans-list/plans-list';

@Component({
  imports: [
    PlansHeader,
    PlansFilters,
    PlansList,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-plans-page',
  styles: ``,
  templateUrl: './plans-page.html',
  providers: [provideIcons({ lucideFileText, lucideRefreshCw })],
})
export default class PlansPage {
  public readonly id = input.required<string>();
  public readonly planTypes = input.required<string[]>();

  private readonly planQueries = injectPlanQueries();

  private readonly queryParams = injectPlanQueryParams({
    planTypes: this.planTypes,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => {
    const id = this.id();
    return {
      ...this.planQueries.list(id, { ...this.filters() }),
      placeholderData: (previousData, previousQuery) =>
        previousQuery?.queryKey.includes(id) ? previousData : undefined,
    };
  });

  protected onFiltersChange(filters: PlanQueryParams) {
    this.queryParams.patch(filters);
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
