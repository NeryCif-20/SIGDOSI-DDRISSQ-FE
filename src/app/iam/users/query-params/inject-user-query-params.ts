import { Signal } from '@angular/core';
import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import { arrayParam, intParam, stringParam } from '../../../shared/query-params/query-param-codecs';
import { PageQueryParamsOptions } from '../../../shared/types/pagination-types';
import { USER_SORT_VALUES, USER_STATUSES } from '../types/user-types';

interface UserQueryParamsOptions extends PageQueryParamsOptions {
  roles: Signal<string[]>;
}

export function injectUserQueryParams({ roles, pageSizes, defaultPage }: UserQueryParamsOptions) {
  const queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    statuses: arrayParam({ defaultValue: [], allowedValues: USER_STATUSES }),
    sort: arrayParam({ defaultValue: [], allowedValues: USER_SORT_VALUES }),
    roles: arrayParam({ defaultValue: [], allowedValues: roles }),
    page: intParam({ min: defaultPage, defaultValue: defaultPage }),
    size: intParam({
      min: pageSizes[0],
      max: pageSizes.at(-1),
      defaultValue: pageSizes[0],
    }),
  });

  const clean = () => queryParams.patch({ search: '', statuses: [], roles: [], page: defaultPage });

  return { ...queryParams, clean };
}
