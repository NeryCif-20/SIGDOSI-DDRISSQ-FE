import { Range } from '../types/range-types';

export function normalizeRange({ min, max }: Range<number | null>): Range<number | null> {
  if (min !== null && max !== null && min > max) {
    return { min: max, max: min };
  }
  return { min, max };
}
