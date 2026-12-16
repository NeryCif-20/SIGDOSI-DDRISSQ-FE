import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import { arrayParam, intParam, stringParam } from '../../../shared/query-params/query-param-codecs';
import { PageQueryParamsOptions } from '../../../shared/types/pagination-types';
import { HEALTH_FACILITY_TYPE_SORT_VALUES } from '../types/health-facility-type-types';

export function injectHealthFacilityTypeQueryParams({
  pageSizes,
  defaultPage,
}: PageQueryParamsOptions) {
  const queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    sort: arrayParam({ defaultValue: [], allowedValues: HEALTH_FACILITY_TYPE_SORT_VALUES }),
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
