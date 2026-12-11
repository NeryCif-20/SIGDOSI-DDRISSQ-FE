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
import { Dms, DmsSortValue } from '../../../../types/dms-types';
import { DmsOptionsCell } from '../dms-options-cell/dms-options-cell';

const columnHelper = createAppColumnHelper<Dms>();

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
  columnHelper.display({
    id: 'options',
    header: 'Opciones',
    enableSorting: false,
    cell: (info) =>
      flexRenderComponent(DmsOptionsCell, {
        inputs: {
          dms: info.row.original,
        },
      }),
    size: 150,
  }),
]);

@Component({
  imports: [HlmTableImports, TanStackTableHeader, TableSortIndicator, FlexRender],
  selector: 'sigdosi-dms-table',
  styles: ``,
  templateUrl: './dms-table.html',
})
export class DmsTable {
  public readonly data = input.required<Dms[]>();
  public readonly sortValues = model.required<DmsSortValue[]>();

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
