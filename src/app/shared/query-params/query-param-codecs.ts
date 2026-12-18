import { areEqual } from '../utils/arrays-util';
import { DECIMAL_PATTERN, INTEGER_PATTERN } from '../validations/patterns';

export type Reactive<T> = T | (() => T);

export function read<T>(input: Reactive<T>): T {
  return typeof input === 'function' ? (input as () => T)() : input;
}

export interface Param<T> {
  parse(raw: readonly string[]): T;
  serialize(value: T): string | string[] | null | undefined;
}

interface Codec<T> {
  fromRaw(raw: readonly string[]): T | null;
  sanitize?(value: T): T | null;
  isValid(value: T): boolean;
  isEmpty?(value: T): boolean;
  toRaw(value: T): string | string[];
  equals?(a: T, b: T): boolean;
}

function createParam<T>(
  codec: Codec<T>,
  defaultValue?: Reactive<T | null | undefined>,
): Param<T | null> {
  const equals = codec.equals ?? Object.is;
  const fallback = (): T | null => read(defaultValue) ?? null;
  const clean = (value: T | null) =>
    value !== null && codec.sanitize ? codec.sanitize(value) : value;
  return {
    parse: (raw) => {
      const value = clean(codec.fromRaw(raw));
      return value !== null && codec.isValid(value) ? value : fallback();
    },
    serialize: (input) => {
      if (input === null || codec.isEmpty?.(input)) {
        return null;
      }
      const value = clean(input);
      if (value === null || !codec.isValid(value)) {
        return;
      }
      const defaultValue = fallback();
      return defaultValue !== null && equals(value, defaultValue) ? null : codec.toRaw(value);
    },
  };
}

export interface IntParamOptions {
  defaultValue?: Reactive<number | null>;
  min?: Reactive<number>;
  max?: Reactive<number>;
}

export function intParam(
  options: IntParamOptions & { defaultValue: Reactive<number> },
): Param<number>;
export function intParam(options?: IntParamOptions): Param<number | null>;
export function intParam(options: IntParamOptions = {}): Param<number | null> {
  return createParam<number>(
    {
      fromRaw: ([raw]) => {
        const value = raw?.trim();
        return value && INTEGER_PATTERN.test(value) ? +value : null;
      },
      isValid: (value) => {
        if (!Number.isSafeInteger(value)) {
          return false;
        }
        const min = read(options.min) ?? Number.MIN_SAFE_INTEGER;
        const max = read(options.max) ?? Number.MAX_SAFE_INTEGER;
        return value >= min && value <= max;
      },
      toRaw: String,
    },
    options.defaultValue,
  );
}

const DEFAULT_DECIMAL_PRECISION = 2;

export interface DecimalParamOptions {
  defaultValue?: Reactive<number | null>;
  min?: Reactive<number>;
  max?: Reactive<number>;
  precision?: number;
}

export function decimalParam(
  options: DecimalParamOptions & { defaultValue: Reactive<number> },
): Param<number>;
export function decimalParam(options?: DecimalParamOptions): Param<number | null>;
export function decimalParam(options: DecimalParamOptions = {}): Param<number | null> {
  const precision = options.precision ?? DEFAULT_DECIMAL_PRECISION;
  return createParam<number>(
    {
      fromRaw: ([raw]) => {
        const value = raw?.trim();
        return value && DECIMAL_PATTERN.test(value) ? +value : null;
      },
      isValid: (value) => {
        const scaled = value * 10 ** precision;
        if (
          !Number.isSafeInteger(Math.round(scaled)) ||
          Math.abs(scaled - Math.round(scaled)) > 1e-6
        ) {
          return false;
        }
        const min = read(options.min) ?? Number.MIN_SAFE_INTEGER;
        const max = read(options.max) ?? Number.MAX_SAFE_INTEGER;
        return value >= min && value <= max;
      },
      toRaw: (value) => String(+value.toFixed(precision)),
    },
    options.defaultValue,
  );
}

const DEFAULT_MAX_LENGTH = 200;

export interface StringParamOptions {
  defaultValue?: Reactive<string | null>;
  minLength?: Reactive<number>;
  maxLength?: Reactive<number>;
}

export function stringParam(
  options: StringParamOptions & { defaultValue: Reactive<string> },
): Param<string>;
export function stringParam(options?: StringParamOptions): Param<string | null>;
export function stringParam(options: StringParamOptions = {}): Param<string | null> {
  return createParam<string>(
    {
      fromRaw: ([raw]) => raw ?? null,
      isValid: (value) => {
        const max = read(options.maxLength) ?? DEFAULT_MAX_LENGTH;
        const min = read(options.minLength) ?? 0;
        return value.trim().length > 0 && value.length >= min && value.length <= max;
      },
      isEmpty: (value) => value.trim() === '',
      toRaw: (value) => value,
    },
    options.defaultValue,
  );
}

export interface ArrayParamOptions<T extends readonly string[]> {
  allowedValues?: Reactive<T>;
  defaultValue?: Reactive<T[number][] | null>;
}

export function arrayParam<const T extends readonly string[] = readonly string[]>(
  options: ArrayParamOptions<T> & { defaultValue: Reactive<T[number][]> },
): Param<T[number][]>;
export function arrayParam<const T extends readonly string[] = readonly string[]>(
  options?: ArrayParamOptions<T>,
): Param<T[number][] | null>;
export function arrayParam<const T extends readonly string[] = readonly string[]>(
  options: ArrayParamOptions<T> = {},
): Param<T[number][] | null> {
  type Item = T[number];
  let cachedList: T | undefined;
  let cachedSet: ReadonlySet<string> | undefined;
  const allowedSet = () => {
    const list = read(options.allowedValues);
    if (list !== cachedList) {
      cachedList = list;
      cachedSet = list && new Set(list);
    }
    return cachedSet;
  };
  return createParam<Item[]>(
    {
      fromRaw: (raw) => (raw.length ? (raw as readonly Item[] as Item[]) : null),
      sanitize: (values) => {
        const allowed = allowedSet();
        const seen = new Set<string>();
        const result: Item[] = [];
        for (const value of values) {
          if (value.trim() === '' || seen.has(value) || (allowed && !allowed.has(value))) {
            continue;
          }
          seen.add(value);
          result.push(value);
        }
        return result.length ? result : null;
      },
      isValid: (values) => values.length > 0,
      isEmpty: (values) => values.length === 0,
      toRaw: (values) => values,
      equals: areEqual,
    },
    options.defaultValue,
  );
}

export interface BooleanParamOptions {
  defaultValue?: Reactive<boolean | null>;
}

export function booleanParam(
  options: BooleanParamOptions & { defaultValue: Reactive<boolean> },
): Param<boolean>;
export function booleanParam(options?: BooleanParamOptions): Param<boolean | null>;
export function booleanParam(options: BooleanParamOptions = {}): Param<boolean | null> {
  return createParam<boolean>(
    {
      fromRaw: ([raw]) => {
        switch (raw) {
          case 'true':
            return true;
          case 'false':
            return false;
          default:
            return null;
        }
      },
      isValid: () => true,
      toRaw: String,
    },
    options.defaultValue,
  );
}
