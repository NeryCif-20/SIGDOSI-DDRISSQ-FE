import { Riss, RissData } from '../types/riss-types';

export function toRissData({ name, dms }: Riss): RissData {
  return {
    name,
    dms: dms.id,
  };
}
