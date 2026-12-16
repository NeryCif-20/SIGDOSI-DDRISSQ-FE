import { Signal } from '@angular/core';
import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import {
  arrayParam,
  decimalParam,
  intParam,
} from '../../../shared/query-params/query-param-codecs';
import { PageQueryParamsOptions } from '../../../shared/types/pagination-types';
import { Range } from '../../../shared/types/range-types';
import { normalizeRange } from '../../../shared/utils/range-util';
import { Community } from '../../communities/types/community-types';
import { normalizeCommunities } from '../../communities/utils/community-util';
import { Riss } from '../../riss/types/riss-types';
import { normalizeRiss } from '../../riss/utils/riss-util';
import {
  HEADQUARTERS_VALUES,
  HEALTH_FACILITY_SORT_VALUES,
  HEALTH_FACILITY_STATUSES,
  PROPERTY_STATUSES,
  PROPERTY_TENURES,
} from '../types/health-facility-types';

interface HealthFacilityQueryParamsOptions extends PageQueryParamsOptions {
  dms: Signal<string[]>;
  riss: Signal<Riss[]>;
  communities: Signal<Community[]>;
  types: Signal<string[]>;
  totalLandAreaBounds: Signal<Range<number>>;
  buildingFootprintBounds: Signal<Range<number>>;
  availableExpansionAreaBounds: Signal<Range<number>>;
}

export function injectHealthFacilityQueryParams({
  dms,
  riss,
  communities,
  types,
  totalLandAreaBounds,
  buildingFootprintBounds,
  availableExpansionAreaBounds,
  pageSizes,
  defaultPage,
}: HealthFacilityQueryParamsOptions) {
  const queryParams = injectQueryParams(
    {
      dms: arrayParam({ defaultValue: [], allowedValues: dms }),
      riss: arrayParam({
        defaultValue: [],
        allowedValues: () => riss().map(({ id }) => id),
      }),
      communities: arrayParam({
        defaultValue: [],
        allowedValues: () => communities().map(({ id }) => id),
      }),
      types: arrayParam({ defaultValue: [], allowedValues: types }),
      isHeadquarters: arrayParam({ defaultValue: [], allowedValues: HEADQUARTERS_VALUES }),
      statuses: arrayParam({ defaultValue: [], allowedValues: HEALTH_FACILITY_STATUSES }),
      propertyTenures: arrayParam({ defaultValue: [], allowedValues: PROPERTY_TENURES }),
      propertyStatuses: arrayParam({ defaultValue: [], allowedValues: PROPERTY_STATUSES }),
      minTotalLandArea: decimalParam({
        min: () => totalLandAreaBounds().min,
        max: () => totalLandAreaBounds().max,
      }),
      maxTotalLandArea: decimalParam({
        min: () => totalLandAreaBounds().min,
        max: () => totalLandAreaBounds().max,
      }),
      minBuildingFootprint: decimalParam({
        min: () => buildingFootprintBounds().min,
        max: () => buildingFootprintBounds().max,
      }),
      maxBuildingFootprint: decimalParam({
        min: () => buildingFootprintBounds().min,
        max: () => buildingFootprintBounds().max,
      }),
      minAvailableExpansionArea: decimalParam({
        min: () => availableExpansionAreaBounds().min,
        max: () => availableExpansionAreaBounds().max,
      }),
      maxAvailableExpansionArea: decimalParam({
        min: () => availableExpansionAreaBounds().min,
        max: () => availableExpansionAreaBounds().max,
      }),
      sort: arrayParam({ defaultValue: [], allowedValues: HEALTH_FACILITY_SORT_VALUES }),
      page: intParam({ min: defaultPage, defaultValue: defaultPage }),
      size: intParam({
        min: pageSizes[0],
        max: pageSizes.at(-1),
        defaultValue: pageSizes[0],
      }),
    },
    {
      refine: (state) => {
        const normalizedRiss = normalizeRiss(state.riss, state.dms, riss());
        const totalLandArea = normalizeRange({
          min: state.minTotalLandArea,
          max: state.maxTotalLandArea,
        });
        const buildingFootprint = normalizeRange({
          min: state.minBuildingFootprint,
          max: state.maxBuildingFootprint,
        });
        const availableExpansionArea = normalizeRange({
          min: state.minAvailableExpansionArea,
          max: state.maxAvailableExpansionArea,
        });
        return {
          ...state,
          riss: normalizedRiss,
          communities: normalizeCommunities(
            state.communities,
            state.dms,
            normalizedRiss,
            communities(),
          ),
          minTotalLandArea: totalLandArea.min,
          maxTotalLandArea: totalLandArea.max,
          minBuildingFootprint: buildingFootprint.min,
          maxBuildingFootprint: buildingFootprint.max,
          minAvailableExpansionArea: availableExpansionArea.min,
          maxAvailableExpansionArea: availableExpansionArea.max,
        };
      },
    },
  );

  const clean = () =>
    queryParams.patch({
      dms: [],
      riss: [],
      communities: [],
      types: [],
      isHeadquarters: [],
      statuses: [],
      propertyTenures: [],
      propertyStatuses: [],
      minTotalLandArea: null,
      maxTotalLandArea: null,
      minBuildingFootprint: null,
      maxBuildingFootprint: null,
      minAvailableExpansionArea: null,
      maxAvailableExpansionArea: null,
      page: defaultPage,
    });

  return { ...queryParams, clean };
}
