import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { injectQuery } from '@tanstack/angular-query';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { injectDmsQueries } from '../../queries/inject-dms-queries';
import { injectDmsQueryParams } from '../../query-params/inject-dms-query-params';
import { DmsQueryParams } from '../../types/dms-types';
import { DmsHeader } from './components/dms-header/dms-header';
import { DmsFilters } from './components/dms-filters/dms-filters';
import { DmsTable } from './components/dms-table/dms-table';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [
    DmsHeader,
    DmsFilters,
    DmsTable,
    Pagination,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-dms-page',
  styles: ``,
  templateUrl: './dms-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export default class DmsPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly dmsQueries = injectDmsQueries();

  private readonly queryParams = injectDmsQueryParams({
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => this.dmsQueries.list({ ...this.filters() }));

  protected onFiltersChange({ page, ...filters }: DmsQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
