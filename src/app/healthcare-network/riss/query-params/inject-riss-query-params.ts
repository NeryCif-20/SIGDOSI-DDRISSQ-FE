import { Signal } from '@angular/core';
import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import { arrayParam, intParam, stringParam } from '../../../shared/query-params/query-param-codecs';
import { PageQueryParamsOptions } from '../../../shared/types/pagination-types';
import { RISS_SORT_VALUES } from '../types/riss-types';

interface RissQueryParamsOptions extends PageQueryParamsOptions {
  dms: Signal<string[]>;
}

export function injectRissQueryParams({ dms, pageSizes, defaultPage }: RissQueryParamsOptions) {
  const queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    dms: arrayParam({ defaultValue: [], allowedValues: dms }),
    sort: arrayParam({ defaultValue: [], allowedValues: RISS_SORT_VALUES }),
    page: intParam({ min: defaultPage, defaultValue: defaultPage }),
    size: intParam({
      min: pageSizes[0],
      max: pageSizes.at(-1),
      defaultValue: pageSizes[0],
    }),
  });

  const clean = () => queryParams.patch({ search: '', dms: [], page: defaultPage });

  return { ...queryParams, clean };
}
