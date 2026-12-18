import { Component } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query';
import { createEmptyPage } from '../../../../../shared/utils/pagination-util';
import { Pagination } from '../../../../../shared/components/pagination/pagination';
import { injectBuildingElementQueries } from '../../queries/inject-building-element-queries';
import { injectBuildingElementQueryParams } from '../../query-params/inject-building-element-query-params';
import { BuildingElementQueryParams } from '../../types/building-element-types';
import { BuildingElementsHeader } from './components/building-elements-header/building-elements-header';
import { BuildingElementsFilters } from './components/building-elements-filters/building-elements-filters';
import { BuildingElementsTable } from './components/building-elements-table/building-elements-table';

const PAGE_SIZES = [10, 20, 50, 100] as const;

const DEFAULT_PAGE = 1;

@Component({
  imports: [BuildingElementsHeader, BuildingElementsFilters, BuildingElementsTable, Pagination],
  selector: 'sigdosi-building-elements-page',
  styles: ``,
  templateUrl: './building-elements-page.html',
})
export default class BuildingElementsPage {
  protected readonly pageSizes = PAGE_SIZES;

  private readonly buildingElementQueries = injectBuildingElementQueries();

  private readonly queryParams = injectBuildingElementQueryParams({
    pageSizes: this.pageSizes,
    defaultPage: DEFAULT_PAGE,
  });

  protected readonly filters = this.queryParams.state;

  protected readonly query = injectQuery(() => {
    const filters = { ...this.filters() };
    return {
      ...this.buildingElementQueries.list(filters),
      placeholderData: (previousData) =>
        previousData ?? createEmptyPage(filters.page, filters.size),
    };
  });

  protected onFiltersChange({ page, ...filters }: BuildingElementQueryParams) {
    this.queryParams.patch({ ...filters, page: page ?? DEFAULT_PAGE });
  }

  protected onCleanFilters() {
    this.queryParams.clean();
  }
}
