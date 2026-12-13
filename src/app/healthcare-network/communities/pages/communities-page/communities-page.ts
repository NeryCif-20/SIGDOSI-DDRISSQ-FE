import { Component, computed, input } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { injectQueryParams } from '../../../../shared/query-params/inject-query-params';
import {
  arrayParam,
  intParam,
  stringParam,
} from '../../../../shared/query-params/query-param-codecs';
import { createEmptyPage } from '../../../../shared/utils/pagination-util';
import { injectCommunityQueries } from '../../queries/inject-community-queries';
import { COMMUNITY_SORT_VALUES, CommunityQueryParams } from '../../types/community-types';
import { CommunitiesFilters } from './components/communities-filters/communities-filters';
import { CommunitiesHeader } from './components/communities-header/communities-header';
import { CommunitiesTable } from './components/communities-table/communities-table';
import { Paged } from '../../../../shared/types/pagination-types';
import { Dms } from '../../../dms/types/dms-types';
import { Riss } from '../../../riss/types/riss-types';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [CommunitiesHeader, CommunitiesFilters, CommunitiesTable, Pagination],
  selector: 'sigdosi-communities-page',
  styles: ``,
  templateUrl: './communities-page.html',
})
export default class CommunitiesPage {
  public readonly dms = input.required<Paged<Dms>>();
  public readonly riss = input.required<Paged<Riss>>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly communityQueries = injectCommunityQueries();

  private readonly allowedDms = computed(() => this.dms().content.map((dms) => dms.id));

  private readonly allowedRiss = computed(() => this.riss().content.map((riss) => riss.id));

  private readonly filtersQuery = injectQuery(() => this.communityQueries.filters());

  protected readonly populationBounds = computed(() => this.filtersQuery.data()!.population);

  private readonly queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    territory: intParam({ min: 1, max: 25 }),
    sector: stringParam({ defaultValue: '' }),
    minPopulation: intParam({
      min: () => this.populationBounds().min,
      max: () => this.populationBounds().max,
    }),
    maxPopulation: intParam({
      min: () => this.populationBounds().min,
      max: () => this.populationBounds().max,
    }),
    dms: arrayParam({ defaultValue: [], allowedValues: () => this.allowedDms() }),
    riss: arrayParam({ defaultValue: [], allowedValues: () => this.allowedRiss() }),
    sort: arrayParam({ defaultValue: [], allowedValues: COMMUNITY_SORT_VALUES }),
    page: intParam({ min: DEFAULT_PAGE, defaultValue: DEFAULT_PAGE }),
    size: intParam({
      min: this.pageSizes[0],
      max: this.pageSizes.at(-1),
      defaultValue: this.pageSizes[0],
    }),
  });

  protected readonly filters = computed(() => this.queryParams.state());

  protected readonly populationRange = computed(() => ({
    min: this.filters().minPopulation,
    max: this.filters().maxPopulation,
  }));

  protected readonly query = injectQuery(() => {
    const filters = { ...this.filters() };
    return {
      ...this.communityQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  private normalizePopulationRange<
    T extends { minPopulation: number | null; maxPopulation: number | null },
  >(state: T): T {
    const { min: limitMin, max: limitMax } = this.populationBounds();
    let { minPopulation: min, maxPopulation: max } = state;
    if (min !== null && max !== null && min > max) {
      [min, max] = [max, min];
    }
    return {
      ...state,
      minPopulation: min === limitMin ? null : min,
      maxPopulation: max === limitMax ? null : max,
    };
  }

  protected onFiltersChange({ page, ...filters }: CommunityQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.patch({
      search: '',
      territory: null,
      sector: '',
      minPopulation: null,
      maxPopulation: null,
      dms: [],
      riss: [],
      page: DEFAULT_PAGE,
    });
  }
}
