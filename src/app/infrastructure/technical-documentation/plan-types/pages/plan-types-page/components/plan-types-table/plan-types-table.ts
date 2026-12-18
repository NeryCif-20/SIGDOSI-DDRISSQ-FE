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
} from '../../../../../../../shared/utils/table-util';
import { IdBadge } from '../../../../../../../shared/components/id-badge/id-badge';
import { TableSortIndicator } from '../../../../../../../shared/components/table-sort-indicator/table-sort-indicator';
import { PlanType, PlanTypeSortValue } from '../../../../types/plan-type-types';
import { PlanTypeOptionsCell } from '../plan-type-options-cell/plan-type-options-cell';

const columnHelper = createAppColumnHelper<PlanType>();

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
  columnHelper.accessor('code', {
    header: () => 'Código',
    size: 150,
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
      flexRenderComponent(PlanTypeOptionsCell, {
        inputs: {
          planType: info.row.original,
        },
      }),
    size: 150,
  }),
]);

@Component({
  imports: [HlmTableImports, TanStackTableHeader, TableSortIndicator, FlexRender],
  selector: 'sigdosi-plan-types-table',
  templateUrl: './plan-types-table.html',
})
export class PlanTypesTable {
  public readonly data = input.required<PlanType[]>();
  public readonly sortValues = model.required<PlanTypeSortValue[]>();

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
