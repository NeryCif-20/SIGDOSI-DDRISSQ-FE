import { WritableSignal } from '@angular/core';
import {
  columnSizingFeature,
  createTableHook,
  functionalUpdate,
  rowSortingFeature,
  SortingState,
  tableFeatures,
  Updater,
} from '@tanstack/angular-table';

const features = tableFeatures({
  rowSortingFeature,
  columnSizingFeature,
});

export const { injectAppTable, createAppColumnHelper } = createTableHook({
  features,
});

export function mapSortingStateToArray<S = string>(sorting: SortingState) {
  return sorting.map((value) => `${value.id},${value.desc ? 'desc' : 'asc'}`) as S[];
}

export function mapArrayToSortingState(queryParams: string[] | null): SortingState {
  return (queryParams ?? []).flatMap((value) => {
    const [id, direction] = value.split(',');
    if (!['asc', 'desc'].includes(direction)) {
      return [];
    }
    return [
      {
        id,
        desc: direction === 'desc',
      },
    ];
  });
}

export function createSortingChangeHandler(
  sorting: WritableSignal<SortingState>,
  sortValuesChange: WritableSignal<string[] | null>,
) {
  return (updater: Updater<SortingState>) => {
    const next = functionalUpdate(updater, sorting());
    sorting.set(next);
    sortValuesChange.set(mapSortingStateToArray(next));
  };
}
