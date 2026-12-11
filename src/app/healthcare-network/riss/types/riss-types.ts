import { Pageable } from '../../../shared/types/pagination-types';
import { Dms } from '../../dms/types/dms-types';

export interface RissData {
  dms: string;
  name: string;
}

export interface Riss {
  id: string;
  dms: Dms;
  name: string;
}

export interface RissQueryParams extends Pageable<RissSortValue> {
  search?: string;
  dms?: string[];
}

interface CreateRissContext {
  action: 'create';
}

interface UpdateRissContext {
  action: 'update';
  riss: Riss;
}

export type ManageRissContext = CreateRissContext | UpdateRissContext;

export const RISS_SORT_VALUES = ['name,asc', 'name,desc', 'dms.name,asc', 'dms.name,desc'] as const;

export type RissSortValue = (typeof RISS_SORT_VALUES)[number];
