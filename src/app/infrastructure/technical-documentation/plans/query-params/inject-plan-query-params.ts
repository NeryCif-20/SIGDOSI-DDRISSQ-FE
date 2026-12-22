import { Signal } from '@angular/core';
import { injectQueryParams } from '../../../../shared/query-params/inject-query-params';
import { arrayParam, intParam } from '../../../../shared/query-params/query-param-codecs';
import { PLAN_MAX_VERSION } from '../types/plan-types';

interface PlanQueryParamsOptions {
  planTypes: Signal<string[]>;
}

export function injectPlanQueryParams({ planTypes }: PlanQueryParamsOptions) {
  const queryParams = injectQueryParams({
    types: arrayParam({ defaultValue: [], allowedValues: planTypes }),
    version: intParam({ min: 1, max: PLAN_MAX_VERSION }),
  });

  const clean = () => queryParams.patch({ types: [], version: null });

  return { ...queryParams, clean };
}
