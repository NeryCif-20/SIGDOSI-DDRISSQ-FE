import { PlanType, PlanTypeData } from '../types/plan-type-types';

export function toPlanTypeData({ code, name, description }: PlanType): PlanTypeData {
  return { code, name, description: description ?? '' };
}
