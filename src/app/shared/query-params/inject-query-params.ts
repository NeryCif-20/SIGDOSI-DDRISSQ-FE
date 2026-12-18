import { computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Params, Router } from '@angular/router';
import { areEqual, toArray } from '../utils/arrays-util';
import { Param } from './query-param-codecs';

export interface QueryParamsOptions<S> {
  normalize?: boolean;
  removeUnknown?: boolean;
  refine?: (state: S) => S;
}

export function injectQueryParams<S extends Record<string, unknown>>(
  schema: { [K in keyof S]: Param<S[K]> },
  { normalize = true, removeUnknown = false, refine }: QueryParamsOptions<S> = {},
) {
  const router = inject(Router);
  const keys = Object.keys(schema) as (keyof S & string)[];
  const queryParams = toSignal(router.routerState.root.queryParamMap, { requireSync: true });
  const state = computed(() => {
    const params = queryParams();
    const out = {} as S;
    for (const key of keys) {
      out[key] = schema[key].parse(params.getAll(key));
    }
    return refine?.(out) ?? out;
  });
  let pending: Params | null = null;
  let replaceUrl = true;
  let flush: Promise<boolean>;
  const navigate = (params: Params, replace = true): Promise<boolean> => {
    if (!pending) {
      pending = {};
      replaceUrl = true;
      flush = Promise.resolve().then(() => {
        const queryParams = pending!;
        pending = null;
        return router.navigate([], {
          queryParams,
          queryParamsHandling: 'merge',
          replaceUrl,
        });
      });
    }
    Object.assign(pending, params);
    replaceUrl &&= replace;
    return flush;
  };
  const patch = (values: Partial<S>, { replaceUrl = true } = {}) => {
    const params: Params = {};
    for (const key of keys) {
      const value = values[key];
      if (value === undefined) {
        continue;
      }
      const serialized = schema[key].serialize(value as S[typeof key]);
      if (serialized !== undefined) {
        params[key] = serialized;
      }
    }
    return Object.keys(params).length ? navigate(params, replaceUrl) : Promise.resolve(true);
  };
  if (normalize) {
    effect(() => {
      const params = queryParams();
      const parsed = state();
      const changes: Params = {};
      for (const key of keys) {
        const serialized = schema[key].serialize(parsed[key]) ?? null;
        if (!areEqual(params.getAll(key), toArray(serialized))) {
          changes[key] = serialized;
        }
      }
      if (removeUnknown) {
        for (const key of params.keys) {
          if (!Object.hasOwn(schema, key)) {
            changes[key] = null;
          }
        }
      }
      if (Object.keys(changes).length) {
        navigate(changes);
      }
    });
  }
  return { state, patch };
}
