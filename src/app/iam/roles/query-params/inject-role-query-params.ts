import { Signal } from '@angular/core';
import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import { arrayParam, intParam, stringParam } from '../../../shared/query-params/query-param-codecs';
import { PageQueryParamsOptions } from '../../../shared/types/pagination-types';
import { ROLE_SORT_VALUES } from '../types/role-types';

interface RoleQueryParamsOptions extends PageQueryParamsOptions {
  permissions: Signal<string[]>;
}

export function injectRoleQueryParams({
  permissions,
  pageSizes,
  defaultPage,
}: RoleQueryParamsOptions) {
  const queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    permissions: arrayParam({ defaultValue: [], allowedValues: permissions }),
    sort: arrayParam({ defaultValue: [], allowedValues: ROLE_SORT_VALUES }),
    page: intParam({ min: defaultPage, defaultValue: defaultPage }),
    size: intParam({
      min: pageSizes[0],
      max: pageSizes.at(-1),
      defaultValue: pageSizes[0],
    }),
  });

  const clean = () => queryParams.patch({ search: '', permissions: [], page: defaultPage });

  return { ...queryParams, clean };
}
