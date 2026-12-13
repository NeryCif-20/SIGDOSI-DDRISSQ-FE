import { Pageable } from '../../../shared/types/pagination-types';
import { Range } from '../../../shared/types/range-types';
import { Riss } from '../../riss/types/riss-types';

export interface CommunityData {
  riss: string;
  name: string;
  territory: number;
  sector: string;
  population: number;
}

export interface Community {
  id: string;
  riss: Riss;
  name: string;
  territory: number;
  sector: string;
  population: number;
}

export interface CommunityQueryParams extends Pageable<CommunitySortValue> {
  search?: string;
  territory?: number | null;
  sector?: string;
  minPopulation?: number | null;
  maxPopulation?: number | null;
  dms?: string[];
  riss?: string[];
}

export interface CommunityFiltersResponse {
  population: Range<number>;
}

interface CreateCommunityContext {
  action: 'create';
}

interface UpdateCommunityContext {
  action: 'update';
  community: Community;
}

export type ManageCommunityContext = CreateCommunityContext | UpdateCommunityContext;

export const COMMUNITY_SORT_VALUES = [
  'name,asc',
  'name,desc',
  'riss.name,asc',
  'riss.name,desc',
  'territory,asc',
  'territory,desc',
  'sector,asc',
  'sector,desc',
  'population,asc',
  'population,desc',
] as const;

export type CommunitySortValue = (typeof COMMUNITY_SORT_VALUES)[number];
