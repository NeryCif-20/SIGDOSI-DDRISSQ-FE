import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import { arrayParam, intParam, stringParam } from '../../../shared/query-params/query-param-codecs';
import { PageQueryParamsOptions } from '../../../shared/types/pagination-types';
import { PERMISSION_ACTIONS, PERMISSION_SORT_VALUES } from '../types/permission-types';

export function injectPermissionQueryParams({ pageSizes, defaultPage }: PageQueryParamsOptions) {
  const queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    actions: arrayParam({ defaultValue: [], allowedValues: PERMISSION_ACTIONS }),
    sort: arrayParam({ defaultValue: [], allowedValues: PERMISSION_SORT_VALUES }),
    page: intParam({ min: defaultPage, defaultValue: defaultPage }),
    size: intParam({
      min: pageSizes[0],
      max: pageSizes.at(-1),
      defaultValue: pageSizes[0],
    }),
  });

  const clean = () => queryParams.patch({ search: '', actions: [], page: defaultPage });

  return { ...queryParams, clean };
}
