import { Pageable } from '../../../../shared/types/pagination-types';

export interface PlanTypeData {
  code: string;
  name: string;
  description: string;
}

export interface PlanType extends Omit<PlanTypeData, 'description'> {
  id: string;
  description: string | null;
}

export interface PlanTypeQueryParams extends Pageable<PlanTypeSortValue> {
  search?: string;
}

interface CreatePlanTypeContext {
  action: 'create';
}

interface UpdatePlanTypeContext {
  action: 'update';
  planType: PlanType;
}

export type ManagePlanTypeContext = CreatePlanTypeContext | UpdatePlanTypeContext;

export const PLAN_TYPE_SORT_VALUES = [
  'code,asc',
  'code,desc',
  'name,asc',
  'name,desc',
  'description,asc',
  'description,desc',
] as const;

export type PlanTypeSortValue = (typeof PLAN_TYPE_SORT_VALUES)[number];
