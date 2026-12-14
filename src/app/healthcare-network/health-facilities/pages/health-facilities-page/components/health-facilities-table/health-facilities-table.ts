import { Component, computed, input, model } from '@angular/core';
import { HlmTableImports } from '@spartan-ng/helm/table';
import {
  FlexRender,
  flexRenderComponent,
  functionalUpdate,
  SortingState,
  TanStackTableHeader,
  Updater,
} from '@tanstack/angular-table';
import { IdBadge } from '../../../../../../shared/components/id-badge/id-badge';
import { TableSortIndicator } from '../../../../../../shared/components/table-sort-indicator/table-sort-indicator';
import {
  createAppColumnHelper,
  injectAppTable,
  mapArrayToSortingState,
  mapSortingStateToArray,
} from '../../../../../../shared/utils/table-util';
import { HealthFacilityStatusBadge } from '../../../../components/health-facility-status-badge/health-facility-status-badge';
import {
  HealthFacility,
  HealthFacilitySortValue,
  PROPERTY_STATUS_LABELS,
  PROPERTY_TENURE_LABELS,
} from '../../../../types/health-facility-types';
import { HealthFacilitiesOptionsCell } from '../health-facilities-options-cell/health-facilities-options-cell';

const columnHelper = createAppColumnHelper<HealthFacility>();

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
  columnHelper.accessor('community.name', {
    id: 'community.name',
    header: () => 'Comunidad',
    size: 200,
  }),
  columnHelper.accessor('community.riss.name', {
    id: 'community.riss.name',
    header: () => 'RISS',
    size: 200,
  }),
  columnHelper.accessor('type.name', {
    id: 'type.name',
    header: () => 'Tipo',
    size: 200,
    enableSorting: false,
  }),
  columnHelper.accessor('isHeadquarters', {
    header: () => 'Sede',
    cell: (info) => (info.getValue() ? 'Sí' : 'No'),
    size: 100,
    enableSorting: false,
  }),
  columnHelper.accessor('status', {
    header: () => 'Estado',
    cell: (info) =>
      flexRenderComponent(HealthFacilityStatusBadge, {
        inputs: {
          status: info.getValue(),
        },
      }),
    size: 180,
    enableSorting: false,
  }),
  columnHelper.accessor('totalLandArea', {
    header: () => 'Terreno total',
    cell: (info) => info.getValue().toLocaleString('es-GT'),
    size: 150,
  }),
  columnHelper.accessor('buildingFootprint', {
    header: () => 'Área construida',
    cell: (info) => info.getValue().toLocaleString('es-GT'),
    size: 170,
  }),
  columnHelper.accessor('availableExpansionArea', {
    header: () => 'Área de expansión',
    cell: (info) => info.getValue().toLocaleString('es-GT'),
    size: 180,
  }),
  columnHelper.accessor('propertyTenure', {
    header: () => 'Tenencia',
    cell: (info) => PROPERTY_TENURE_LABELS[info.getValue()],
    size: 150,
    enableSorting: false,
  }),
  columnHelper.accessor('propertyStatus', {
    header: () => 'Estado del inmueble',
    cell: (info) => PROPERTY_STATUS_LABELS[info.getValue()],
    size: 200,
    enableSorting: false,
  }),
  columnHelper.display({
    id: 'options',
    header: 'Opciones',
    enableSorting: false,
    cell: (info) =>
      flexRenderComponent(HealthFacilitiesOptionsCell, {
        inputs: {
          healthFacility: info.row.original,
        },
      }),
    size: 150,
  }),
]);

@Component({
  imports: [HlmTableImports, TanStackTableHeader, TableSortIndicator, FlexRender],
  selector: 'sigdosi-health-facilities-table',
  styles: ``,
  templateUrl: './health-facilities-table.html',
})
export class HealthFacilitiesTable {
  public readonly data = input.required<HealthFacility[]>();
  public readonly sortValues = model.required<HealthFacilitySortValue[]>();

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
