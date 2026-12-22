import { SchemaPath, validate } from '@angular/forms/signals';
import { CUI_PATTERN } from './patterns';

const MUNICIPALITIES_BY_DEPARTMENT: Record<number, number> = {
  1: 17,
  2: 8,
  3: 16,
  4: 16,
  5: 13,
  6: 14,
  7: 19,
  8: 8,
  9: 24,
  10: 21,
  11: 9,
  12: 30,
  13: 33,
  14: 21,
  15: 8,
  16: 17,
  17: 14,
  18: 5,
  19: 11,
  20: 11,
  21: 7,
  22: 17,
};

export function isValidCui(cui: string): boolean {
  if (!CUI_PATTERN.test(cui)) return false;
  const checkDigit = Number(cui[8]);
  const department = Number(cui.slice(9, 11));
  const municipality = Number(cui.slice(11, 13));
  const maxMunicipality = MUNICIPALITIES_BY_DEPARTMENT[department];
  if (maxMunicipality === undefined) return false;
  if (municipality < 1 || municipality > maxMunicipality) return false;
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    sum += Number(cui[i]) * (i + 2);
  }
  return sum % 11 === checkDigit;
}

export function cui(path: SchemaPath<string>, options?: { message?: string }): void {
  validate(path, ({ value }) => {
    if (!isValidCui(value())) {
      return {
        kind: 'invalidCUI',
        message: options?.message || 'El CUI debe tener un formato válido',
      };
    }
    return null;
  });
}
