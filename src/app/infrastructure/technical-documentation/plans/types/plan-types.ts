import { PlanType } from '../../plan-types/types/plan-type-types';

export const PLAN_FILE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/svg+xml',
  'application/pdf',
] as const;
export const PLAN_FILE_MAX_SIZE = 5 * 1024 * 1024;
export const PLAN_MAX_VERSION = 32767;

export interface PlanData {
  type: string;
  files: File[];
  version: number | null;
  notes: string;
}

export interface PlanPayload {
  type: string;
  file?: File;
  version: number | null;
  notes?: string;
}

export interface Plan {
  id: string;
  type: PlanType;
  path: string;
  version: number;
  notes: string | null;
}

export interface PlanQueryParams {
  types?: string[];
  version?: number | null;
}

interface CreatePlanContext {
  action: 'create';
  healthFacilityId: string;
}

interface UpdatePlanContext {
  action: 'update';
  healthFacilityId: string;
  plan: Plan;
}

interface DeletePlanContext {
  action: 'delete';
  healthFacilityId: string;
  plan: Plan;
}

export type ManagePlanContext = CreatePlanContext | UpdatePlanContext | DeletePlanContext;
