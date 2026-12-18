import { Component } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query';
import { createEmptyPage } from '../../../../../shared/utils/pagination-util';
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
  imports: [BuildingMaterialsHeader, BuildingMaterialsFilters, BuildingMaterialsTable, Pagination],
  selector: 'sigdosi-building-materials-page',
  styles: ``,
  templateUrl: './building-materials-page.html',
})
export default class BuildingMaterialsPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly buildingMaterialQueries = injectBuildingMaterialQueries();

  private readonly queryParams = injectBuildingMaterialQueryParams({
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => {
    const filters = { ...this.filters() };
    return {
      ...this.buildingMaterialQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  protected onFiltersChange({ page, ...filters }: BuildingMaterialQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
