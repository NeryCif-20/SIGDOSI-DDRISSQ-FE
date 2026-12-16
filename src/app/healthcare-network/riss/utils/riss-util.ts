import { Riss, RissData } from '../types/riss-types';

export function toRissData({ name, dms }: Riss): RissData {
  return {
    name,
    dms: dms.id,
  };
}

export function normalizeRiss(selectedRiss: string[], selectedDms: string[], riss: Riss[]) {
  if (!selectedDms.length || !selectedRiss.length) {
    return selectedRiss;
  }
  const allowed = new Set(
    riss.filter(({ dms }) => selectedDms.includes(dms.id)).map(({ id }) => id),
  );
  return selectedRiss.filter((id) => allowed.has(id));
}
