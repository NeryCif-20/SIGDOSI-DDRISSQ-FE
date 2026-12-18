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
  BuildingElement,
  BuildingElementSortValue,
} from '../../../../types/building-element-types';
import { BuildingElementOptionsCell } from '../building-element-options-cell/building-element-options-cell';

const columnHelper = createAppColumnHelper<BuildingElement>();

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
  columnHelper.accessor('hasBuildingMaterial', {
    header: () => 'Tiene material de construcción',
    cell: (info) => (info.getValue() ? 'Sí' : 'No'),
    size: 150,
  }),
  columnHelper.display({
    id: 'options',
    header: 'Opciones',
    enableSorting: false,
    cell: (info) =>
      flexRenderComponent(BuildingElementOptionsCell, {
        inputs: {
          buildingElement: info.row.original,
        },
      }),
    size: 150,
  }),
]);

@Component({
  imports: [HlmTableImports, TanStackTableHeader, TableSortIndicator, FlexRender],
  selector: 'sigdosi-building-elements-table',
  styles: ``,
  templateUrl: './building-elements-table.html',
})
export class BuildingElementsTable {
  public readonly data = input.required<BuildingElement[]>();
  public readonly sortValues = model.required<BuildingElementSortValue[]>();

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
