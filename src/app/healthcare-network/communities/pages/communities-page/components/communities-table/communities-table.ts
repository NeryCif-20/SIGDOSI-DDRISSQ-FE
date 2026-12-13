import { Component, computed, input, model } from '@angular/core';
import {
  FlexRender,
  flexRenderComponent,
  functionalUpdate,
  SortingState,
  TanStackTableHeader,
  Updater,
} from '@tanstack/angular-table';
import { HlmTableImports } from '@spartan-ng/helm/table';
import {
  createAppColumnHelper,
  injectAppTable,
  mapArrayToSortingState,
  mapSortingStateToArray,
} from '../../../../../../shared/utils/table-util';
import { IdBadge } from '../../../../../../shared/components/id-badge/id-badge';
import { TableSortIndicator } from '../../../../../../shared/components/table-sort-indicator/table-sort-indicator';
import { Community, CommunitySortValue } from '../../../../types/community-types';
import { CommunitiesOptionsCell } from '../communities-options-cell/communities-options-cell';

const columnHelper = createAppColumnHelper<Community>();

const columns = columnHelper.columns([
  columnHelper.accessor('id', {
    header: 'ID',
    enableSorting: false,
    cell: (info) =>
      flexRenderComponent(IdBadge, {
        inputs: {
          id: info.getValue(),
        },
      }),
    size: 250,
  }),
  columnHelper.accessor('name', {
    header: () => 'Nombre',
    size: 250,
  }),
  columnHelper.accessor('riss.name', {
    id: 'riss.name',
    header: () => 'RISS',
    size: 250,
  }),
  columnHelper.accessor('territory', {
    header: () => 'Territorio',
    size: 120,
  }),
  columnHelper.accessor('sector', {
    header: () => 'Sector',
    size: 100,
  }),
  columnHelper.accessor('population', {
    header: () => 'Población',
    cell: (info) => info.getValue().toLocaleString('es-GT'),
    size: 150,
  }),
  columnHelper.display({
    id: 'options',
    header: 'Opciones',
    enableSorting: false,
    cell: (info) =>
      flexRenderComponent(CommunitiesOptionsCell, {
        inputs: {
          community: info.row.original,
        },
      }),
    size: 150,
  }),
]);

@Component({
  imports: [HlmTableImports, TanStackTableHeader, TableSortIndicator, FlexRender],
  selector: 'sigdosi-communities-table',
  styles: ``,
  templateUrl: './communities-table.html',
})
export class CommunitiesTable {
  public readonly data = input.required<Community[]>();
  public readonly sortValues = model.required<CommunitySortValue[]>();

  private readonly sorting = computed(() => mapArrayToSortingState(this.sortValues()));

  protected readonly table = injectAppTable(() => ({
    columns,
    data: this.data(),
    manualSorting: true,
    isMultiSortEvent: () => true,
    state: {
      sorting: this.sorting(),
    },
    onSortingChange: (updater) => this.onSortingChange(updater),
  }));

  private onSortingChange(updater: Updater<SortingState>) {
    const next = functionalUpdate(updater, this.sorting());
    this.sortValues.set(mapSortingStateToArray(next));
  }
}
