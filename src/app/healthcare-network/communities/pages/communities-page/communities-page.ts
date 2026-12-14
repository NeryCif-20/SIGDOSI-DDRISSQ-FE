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
  public readonly dms = input.required<string[]>();
  public readonly riss = input.required<Riss[]>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly communityQueries = injectCommunityQueries();

  private readonly filtersQuery = injectQuery(() => this.communityQueries.filters());

  protected readonly populationBounds = computed(() => this.filtersQuery.data()!.population);

  private readonly queryParams = injectQueryParams(
    {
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
      dms: arrayParam({ defaultValue: [], allowedValues: () => this.dms() }),
      riss: arrayParam({
        defaultValue: [],
        allowedValues: () => this.riss().map((riss) => riss.id),
      }),
      sort: arrayParam({ defaultValue: [], allowedValues: COMMUNITY_SORT_VALUES }),
      page: intParam({ min: DEFAULT_PAGE, defaultValue: DEFAULT_PAGE }),
      size: intParam({
        min: this.pageSizes[0],
        max: this.pageSizes.at(-1),
        defaultValue: this.pageSizes[0],
      }),
    },
    {
      refine: (state) => {
        let { minPopulation, maxPopulation, riss } = state;
        if (minPopulation !== null && maxPopulation !== null && minPopulation > maxPopulation) {
          [minPopulation, maxPopulation] = [maxPopulation, minPopulation];
        }
        if (state.dms.length && riss.length) {
          const allowedRiss = new Set(
            this.riss()
              .filter(({ dms }) => state.dms.includes(dms.id))
              .map(({ id }) => id),
          );
          riss = riss.filter((id) => allowedRiss.has(id));
        }
        return {
          ...state,
          minPopulation,
          maxPopulation,
          riss,
        };
      },
    },
  );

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
