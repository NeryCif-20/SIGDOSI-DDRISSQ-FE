import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideRefreshCw } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { injectQuery } from '@tanstack/angular-query';
import { Pagination } from '../../../../../shared/components/pagination/pagination';
import { injectBuildingMaterialQueries } from '../../queries/inject-building-material-queries';
import { injectBuildingMaterialQueryParams } from '../../query-params/inject-building-material-query-params';
import { BuildingMaterialQueryParams } from '../../types/building-material-types';
import { BuildingMaterialsHeader } from './components/building-materials-header/building-materials-header';
import { BuildingMaterialsFilters } from './components/building-materials-filters/building-materials-filters';
import { BuildingMaterialsTable } from './components/building-materials-table/building-materials-table';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [
    BuildingMaterialsHeader,
    BuildingMaterialsFilters,
    BuildingMaterialsTable,
    Pagination,
    HlmButtonImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    NgIcon,
  ],
  selector: 'sigdosi-building-materials-page',
  styles: ``,
  templateUrl: './building-materials-page.html',
  providers: [provideIcons({ lucideCircleAlert, lucideRefreshCw })],
})
export default class BuildingMaterialsPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly buildingMaterialQueries = injectBuildingMaterialQueries();

  private readonly queryParams = injectBuildingMaterialQueryParams({
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() =>
    this.buildingMaterialQueries.list({ ...this.filters() }),
  );

  protected onFiltersChange({ page, ...filters }: BuildingMaterialQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
