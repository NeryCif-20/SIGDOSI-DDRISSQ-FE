import { Plan, PlanData, PlanPayload } from '../types/plan-types';

export function toPlanData({ type, version, notes }: Plan): PlanData {
  return {
    type: type.id,
    files: [],
    version,
    notes: notes ?? '',
  };
}

export function toPlanPayload(
  { type, files, version, notes }: PlanData,
  isUpdate: boolean,
): PlanPayload {
  const trimmedNotes = notes.trim();
  return {
    type,
    file: files[0],
    version,
    notes: isUpdate ? trimmedNotes : trimmedNotes || undefined,
  };
}
