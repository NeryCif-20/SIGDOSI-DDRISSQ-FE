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
import { CommunityFilters } from './components/community-filters/community-filters';
import { CommunityHeader } from './components/community-header/community-header';
import { CommunityTable } from './components/community-table/community-table';
import { Paged } from '../../../../shared/types/pagination-types';
import { Dms } from '../../../dms/types/dms-types';
import { Riss } from '../../../riss/types/riss-types';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [CommunityHeader, CommunityFilters, CommunityTable, Pagination],
  selector: 'sigdosi-community-page',
  styles: ``,
  templateUrl: './community-page.html',
})
export default class CommunityPage {
  public readonly dms = input.required<Paged<Dms>>();
  public readonly riss = input.required<Paged<Riss>>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly communityQueries = injectCommunityQueries();

  private readonly allowedDms = computed(() => this.dms().content.map((dms) => dms.id));

  private readonly allowedRiss = computed(() => this.riss().content.map((riss) => riss.id));

  private readonly queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    territory: intParam({ min: 1, max: 25 }),
    sector: stringParam({ defaultValue: '' }),
    minPopulation: intParam({
      min: 0,
    }),
    maxPopulation: intParam({
      min: 0,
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
