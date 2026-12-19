import { Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { injectQuery } from '@tanstack/angular-query';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { injectCommunityQueries } from '../../queries/inject-community-queries';
import { injectCommunityQueryParams } from '../../query-params/inject-community-query-params';
import { CommunityQueryParams } from '../../types/community-types';
import { CommunitiesFilters } from './components/communities-filters/communities-filters';
import { CommunitiesHeader } from './components/communities-header/communities-header';
import { CommunitiesTable } from './components/communities-table/communities-table';
import { Riss } from '../../../riss/types/riss-types';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [
    CommunitiesHeader,
    CommunitiesFilters,
    CommunitiesTable,
    Pagination,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-communities-page',
  styles: ``,
  templateUrl: './communities-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export default class CommunitiesPage {
  public readonly dms = input.required<string[]>();
  public readonly riss = input.required<Riss[]>();

  protected readonly pageSizes = PAGE_SIZES;

  private readonly communityQueries = injectCommunityQueries();

  private readonly filtersQuery = injectQuery(() => this.communityQueries.filters());

  protected readonly populationBounds = computed(() => this.filtersQuery.data()!.population);

  private readonly queryParams = injectCommunityQueryParams({
    dms: this.dms,
    riss: this.riss,
    populationBounds: this.populationBounds,
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly populationRange = computed(() => ({
    min: this.filters().minPopulation,
    max: this.filters().maxPopulation,
  }));

  protected readonly query = injectQuery(() => this.communityQueries.list({ ...this.filters() }));

  protected onFiltersChange({ page, ...filters }: CommunityQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
