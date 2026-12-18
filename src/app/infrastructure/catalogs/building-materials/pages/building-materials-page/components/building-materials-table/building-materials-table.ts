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
import {
  BuildingMaterial,
  BuildingMaterialSortValue,
} from '../../../../types/building-material-types';
import { BuildingMaterialOptionsCell } from '../building-material-options-cell/building-material-options-cell';

const columnHelper = createAppColumnHelper<BuildingMaterial>();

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
      flexRenderComponent(BuildingMaterialOptionsCell, {
        inputs: {
          buildingMaterial: info.row.original,
        },
      }),
    size: 150,
  }),
]);

@Component({
  imports: [HlmTableImports, TanStackTableHeader, TableSortIndicator, FlexRender],
  selector: 'sigdosi-building-materials-table',
  styles: ``,
  templateUrl: './building-materials-table.html',
})
export class BuildingMaterialsTable {
  public readonly data = input.required<BuildingMaterial[]>();
  public readonly sortValues = model.required<BuildingMaterialSortValue[]>();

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
