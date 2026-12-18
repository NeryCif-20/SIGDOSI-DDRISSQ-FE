import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import { arrayParam, intParam, stringParam } from '../../../shared/query-params/query-param-codecs';
import { PageQueryParamsOptions } from '../../../shared/types/pagination-types';
import {
  BUILDING_ELEMENT_SORT_VALUES,
  HAS_BUILDING_MATERIAL_VALUES,
} from '../types/building-element-types';

export function injectBuildingElementQueryParams({
  pageSizes,
  defaultPage,
}: PageQueryParamsOptions) {
  const queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    hasBuildingMaterial: arrayParam({
      defaultValue: [],
      allowedValues: HAS_BUILDING_MATERIAL_VALUES,
    }),
    sort: arrayParam({ defaultValue: [], allowedValues: BUILDING_ELEMENT_SORT_VALUES }),
    page: intParam({ min: defaultPage, defaultValue: defaultPage }),
    size: intParam({
      min: pageSizes[0],
      max: pageSizes.at(-1),
      defaultValue: pageSizes[0],
    }),
  });

  const clean = () => queryParams.patch({ search: '', hasBuildingMaterial: [], page: defaultPage });

  return { ...queryParams, clean };
}
