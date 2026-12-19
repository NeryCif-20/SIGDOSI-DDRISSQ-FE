import { Signal } from '@angular/core';
import { injectQueryParams } from '../../../../shared/query-params/inject-query-params';
import { arrayParam, stringParam } from '../../../../shared/query-params/query-param-codecs';

interface FacilityElementQueryParamsOptions {
  buildingMaterials: Signal<string[]>;
}

export function injectFacilityElementQueryParams({
  buildingMaterials,
}: FacilityElementQueryParamsOptions) {
  const queryParams = injectQueryParams({
    search: stringParam({ defaultValue: '' }),
    buildingMaterials: arrayParam({ defaultValue: [], allowedValues: buildingMaterials }),
  });

  const clean = () => queryParams.patch({ search: '', buildingMaterials: [] });

  return { ...queryParams, clean };
}
