import { Pageable } from '../../../shared/types/pagination-types';

export interface DmsData {
  name: string;
}

export interface Dms extends DmsData {
  id: string;
}

export interface DmsQueryParams extends Pageable<DmsSortValue> {
  search?: string;
}

interface CreateDmsContext {
  action: 'create';
}

interface UpdateDmsContext {
  action: 'update';
  dms: Dms;
}

export type ManageDmsContext = CreateDmsContext | UpdateDmsContext;

export const DMS_SORT_VALUES = ['name,asc', 'name,desc'] as const;

export type DmsSortValue = (typeof DMS_SORT_VALUES)[number];
