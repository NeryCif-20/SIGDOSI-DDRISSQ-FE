import { Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { injectQuery } from '@tanstack/angular-query';
import { Community } from '../../../../healthcare-network/communities/types/community-types';
import { HealthFacility } from '../../../../healthcare-network/health-facilities/types/health-facility-types';
import { Riss } from '../../../../healthcare-network/riss/types/riss-types';
import { injectRequestQueries } from '../../queries/inject-request-queries';
import { injectRequestQueryParams } from '../../query-params/inject-request-query-params';
import { RequestQueryParams } from '../../types/request-types';
import { toBounds } from '../../utils/request-util';
import { RequestsBoard } from './components/requests-board/requests-board';
import { RequestsFilters } from './components/requests-filters/requests-filters';
import { RequestsHeader } from './components/requests-header/requests-header';

@Component({
  imports: [
    RequestsHeader,
    RequestsFilters,
    RequestsBoard,
    HlmButtonImports,
    HlmEmptyImports,
    NgIcon,
  ],
  selector: 'sigdosi-requests-page',
  styles: ``,
  templateUrl: './requests-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export default class RequestsPage {
  public readonly healthFacility = input<HealthFacility>();
  public readonly dms = input<string[]>();
  public readonly riss = input<Riss[]>();
  public readonly communities = input<Community[]>();
  public readonly healthFacilities = input<HealthFacility[]>();

  private readonly requestQueries = injectRequestQueries();

  private readonly filtersQuery = injectQuery(() => this.requestQueries.filters());

  protected readonly aproximateCostBounds = computed(() =>
    toBounds(this.filtersQuery.data()!.aproximateCost),
  );

  protected readonly roomsToExpandBounds = computed(() =>
    toBounds(this.filtersQuery.data()!.roomsToExpand),
  );

  private readonly queryParams = injectRequestQueryParams({
    dms: computed(() => this.dms() ?? []),
    riss: computed(() => this.riss() ?? []),
    communities: computed(() => this.communities() ?? []),
    healthFacilities: computed(() => this.healthFacilities() ?? []),
    aproximateCostBounds: this.aproximateCostBounds,
    roomsToExpandBounds: this.roomsToExpandBounds,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly aproximateCostRange = computed(() => ({
    min: this.filters().minAproximateCost,
    max: this.filters().maxAproximateCost,
  }));

  protected readonly roomsToExpandRange = computed(() => ({
    min: this.filters().minRoomsToExpand,
    max: this.filters().maxRoomsToExpand,
  }));

  protected readonly requestedDateRange = computed(() => ({
    min: this.filters().minRequestedDate,
    max: this.filters().maxRequestedDate,
  }));

  private readonly effectiveFilters = computed<RequestQueryParams>(() => {
    const filters = this.filters();
    const healthFacility = this.healthFacility();
    if (!healthFacility) {
      return filters;
    }
    return {
      search: filters.search,
      minAproximateCost: filters.minAproximateCost,
      maxAproximateCost: filters.maxAproximateCost,
      minRoomsToExpand: filters.minRoomsToExpand,
      maxRoomsToExpand: filters.maxRoomsToExpand,
      minRequestedDate: filters.minRequestedDate,
      maxRequestedDate: filters.maxRequestedDate,
      healthFacilities: [healthFacility.id],
    };
  });

  protected readonly query = injectQuery(() => {
    const healthFacilityId = this.healthFacility()?.id;
    return {
      ...this.requestQueries.list(healthFacilityId, this.effectiveFilters()),
      placeholderData: (previousData, previousQuery) =>
        previousQuery?.queryKey[2] === (healthFacilityId ?? null) ? previousData : undefined,
    };
  });

  protected onFiltersChange(filters: RequestQueryParams) {
    this.queryParams.patch(filters);
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
