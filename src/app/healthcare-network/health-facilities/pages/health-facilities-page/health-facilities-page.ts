import { Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { injectQuery } from '@tanstack/angular-query';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { Paged } from '../../../../shared/types/pagination-types';
import { Community } from '../../../communities/types/community-types';
import { Riss } from '../../../riss/types/riss-types';
import { HealthFacilityType } from '../../../health-facility-types/types/health-facility-type-types';
import { injectHealthFacilityQueries } from '../../queries/inject-health-facility-queries';
import { injectHealthFacilityQueryParams } from '../../query-params/inject-health-facility-query-params';
import { HealthFacilityQueryParams } from '../../types/health-facility-types';
import { HealthFacilitiesFilters } from './components/health-facilities-filters/health-facilities-filters';
import { HealthFacilitiesHeader } from './components/health-facilities-header/health-facilities-header';
import { HealthFacilitiesTable } from './components/health-facilities-table/health-facilities-table';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [
    HealthFacilitiesHeader,
    HealthFacilitiesFilters,
    HealthFacilitiesTable,
    Pagination,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-health-facilities-page',
  styles: ``,
  templateUrl: './health-facilities-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export default class HealthFacilitiesPage {
  public readonly dms = input.required<string[]>();
  public readonly riss = input.required<Riss[]>();
  public readonly communities = input.required<Community[]>();
  public readonly types = input.required<Paged<HealthFacilityType>>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly healthFacilityQueries = injectHealthFacilityQueries();

  private readonly allowedTypes = computed(() => this.types().content.map((type) => type.id));

  private readonly filtersQuery = injectQuery(() => this.healthFacilityQueries.filters());

  protected readonly totalLandAreaBounds = computed(() => this.filtersQuery.data()!.totalLandArea);

  protected readonly buildingFootprintBounds = computed(
    () => this.filtersQuery.data()!.buildingFootprint,
  );

  protected readonly availableExpansionAreaBounds = computed(
    () => this.filtersQuery.data()!.availableExpansionArea,
  );

  private readonly queryParams = injectHealthFacilityQueryParams({
    dms: this.dms,
    riss: this.riss,
    communities: this.communities,
    types: this.allowedTypes,
    totalLandAreaBounds: this.totalLandAreaBounds,
    buildingFootprintBounds: this.buildingFootprintBounds,
    availableExpansionAreaBounds: this.availableExpansionAreaBounds,
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly totalLandAreaRange = computed(() => ({
    min: this.filters().minTotalLandArea,
    max: this.filters().maxTotalLandArea,
  }));

  protected readonly buildingFootprintRange = computed(() => ({
    min: this.filters().minBuildingFootprint,
    max: this.filters().maxBuildingFootprint,
  }));

  protected readonly availableExpansionAreaRange = computed(() => ({
    min: this.filters().minAvailableExpansionArea,
    max: this.filters().maxAvailableExpansionArea,
  }));

  protected readonly query = injectQuery(() =>
    this.healthFacilityQueries.list({ ...this.filters() }),
  );

  protected onFiltersChange({ page, ...filters }: HealthFacilityQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
