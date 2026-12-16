import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import { arrayParam, intParam, stringParam } from '../../../shared/query-params/query-param-codecs';
import { PageQueryParamsOptions } from '../../../shared/types/pagination-types';
import { DMS_SORT_VALUES } from '../types/dms-types';

export function injectDmsQueryParams({ pageSizes, defaultPage }: PageQueryParamsOptions) {
  const queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    sort: arrayParam({ defaultValue: [], allowedValues: DMS_SORT_VALUES }),
    page: intParam({ min: defaultPage, defaultValue: defaultPage }),
    size: intParam({
      min: pageSizes[0],
      max: pageSizes.at(-1),
      defaultValue: pageSizes[0],
    }),
  });

  const clean = () => queryParams.patch({ search: '', page: defaultPage });

  return { ...queryParams, clean };
}
