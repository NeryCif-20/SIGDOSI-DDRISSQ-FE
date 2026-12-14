import { Component, computed, input } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { injectQueryParams } from '../../../../shared/query-params/inject-query-params';
import {
  arrayParam,
  decimalParam,
  intParam,
  stringParam,
} from '../../../../shared/query-params/query-param-codecs';
import { Paged } from '../../../../shared/types/pagination-types';
import { createEmptyPage } from '../../../../shared/utils/pagination-util';
import { HealthFacilityType } from '../../../health-facility-types/types/health-facility-type-types';
import { injectHealthFacilityQueries } from '../../queries/inject-health-facility-queries';
import {
  HEADQUARTERS_VALUES,
  HEALTH_FACILITY_SORT_VALUES,
  HEALTH_FACILITY_STATUSES,
  HealthFacilityQueryParams,
  PROPERTY_STATUSES,
  PROPERTY_TENURES,
} from '../../types/health-facility-types';
import { HealthFacilitiesFilters } from './components/health-facilities-filters/health-facilities-filters';
import { HealthFacilitiesHeader } from './components/health-facilities-header/health-facilities-header';
import { HealthFacilitiesTable } from './components/health-facilities-table/health-facilities-table';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [HealthFacilitiesHeader, HealthFacilitiesFilters, HealthFacilitiesTable, Pagination],
  selector: 'sigdosi-health-facilities-page',
  styles: ``,
  templateUrl: './health-facilities-page.html',
})
export default class HealthFacilitiesPage {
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

  private readonly queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    types: arrayParam({ defaultValue: [], allowedValues: () => this.allowedTypes() }),
    isHeadquarters: arrayParam({ defaultValue: [], allowedValues: HEADQUARTERS_VALUES }),
    statuses: arrayParam({ defaultValue: [], allowedValues: HEALTH_FACILITY_STATUSES }),
    propertyTenures: arrayParam({ defaultValue: [], allowedValues: PROPERTY_TENURES }),
    propertyStatuses: arrayParam({ defaultValue: [], allowedValues: PROPERTY_STATUSES }),
    minTotalLandArea: decimalParam({
      min: () => this.totalLandAreaBounds().min,
      max: () => this.totalLandAreaBounds().max,
    }),
    maxTotalLandArea: decimalParam({
      min: () => this.totalLandAreaBounds().min,
      max: () => this.totalLandAreaBounds().max,
    }),
    minBuildingFootprint: decimalParam({
      min: () => this.buildingFootprintBounds().min,
      max: () => this.buildingFootprintBounds().max,
    }),
    maxBuildingFootprint: decimalParam({
      min: () => this.buildingFootprintBounds().min,
      max: () => this.buildingFootprintBounds().max,
    }),
    minAvailableExpansionArea: decimalParam({
      min: () => this.availableExpansionAreaBounds().min,
      max: () => this.availableExpansionAreaBounds().max,
    }),
    maxAvailableExpansionArea: decimalParam({
      min: () => this.availableExpansionAreaBounds().min,
      max: () => this.availableExpansionAreaBounds().max,
    }),
    sort: arrayParam({ defaultValue: [], allowedValues: HEALTH_FACILITY_SORT_VALUES }),
    page: intParam({ min: DEFAULT_PAGE, defaultValue: DEFAULT_PAGE }),
    size: intParam({
      min: this.pageSizes[0],
      max: this.pageSizes.at(-1),
      defaultValue: this.pageSizes[0],
    }),
  });

  protected readonly filters = computed(() => this.queryParams.state());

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

  protected readonly query = injectQuery(() => {
    const filters = { ...this.filters() };
    return {
      ...this.healthFacilityQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  protected onFiltersChange({ page, ...filters }: HealthFacilityQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.patch({
      search: '',
      types: [],
      isHeadquarters: [],
      statuses: [],
      propertyTenures: [],
      propertyStatuses: [],
      minTotalLandArea: null,
      maxTotalLandArea: null,
      minBuildingFootprint: null,
      maxBuildingFootprint: null,
      minAvailableExpansionArea: null,
      maxAvailableExpansionArea: null,
      page: DEFAULT_PAGE,
    });
  }
}
