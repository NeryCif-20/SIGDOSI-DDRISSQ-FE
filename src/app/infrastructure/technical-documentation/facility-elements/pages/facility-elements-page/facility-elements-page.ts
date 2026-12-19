import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBlocks, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { injectQuery } from '@tanstack/angular-query';
import { injectFacilityElementQueries } from '../../queries/inject-facility-element-queries';
import { injectFacilityElementQueryParams } from '../../query-params/inject-facility-element-query-params';
import { FacilityElementQueryParams } from '../../types/facility-element-types';
import { FacilityElementsFilters } from './components/facility-elements-filters/facility-elements-filters';
import { FacilityElementsHeader } from './components/facility-elements-header/facility-elements-header';
import { FacilityElementsList } from './components/facility-elements-list/facility-elements-list';

@Component({
  imports: [
    FacilityElementsHeader,
    FacilityElementsFilters,
    FacilityElementsList,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-facility-elements-page',
  styles: ``,
  templateUrl: './facility-elements-page.html',
  providers: [provideIcons({ lucideBlocks, lucideRefreshCw })],
})
export default class FacilityElementsPage {
  public readonly id = input.required<string>();
  public readonly buildingMaterials = input.required<string[]>();

  private readonly facilityElementQueries = injectFacilityElementQueries();

  private readonly queryParams = injectFacilityElementQueryParams({
    buildingMaterials: this.buildingMaterials,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => {
    const id = this.id();
    return {
      ...this.facilityElementQueries.list(id, { ...this.filters() }),
      placeholderData: (previousData, previousQuery) =>
        previousQuery?.queryKey.includes(id) ? previousData : undefined,
    };
  });

  protected onFiltersChange(filters: FacilityElementQueryParams) {
    this.queryParams.patch(filters);
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
