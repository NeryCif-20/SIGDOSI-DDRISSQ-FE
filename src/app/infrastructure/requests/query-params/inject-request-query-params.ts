import { Signal } from '@angular/core';
import { Community } from '../../../healthcare-network/communities/types/community-types';
import { normalizeCommunities } from '../../../healthcare-network/communities/utils/community-util';
import { HealthFacility } from '../../../healthcare-network/health-facilities/types/health-facility-types';
import { normalizeHealthFacilities } from '../../../healthcare-network/health-facilities/utils/health-facility-util';
import { Riss } from '../../../healthcare-network/riss/types/riss-types';
import { normalizeRiss } from '../../../healthcare-network/riss/utils/riss-util';
import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import {
  arrayParam,
  decimalParam,
  intParam,
  stringParam,
} from '../../../shared/query-params/query-param-codecs';
import { Range } from '../../../shared/types/range-types';
import { normalizeRange } from '../../../shared/utils/range-util';
import { isIsoDate } from '../utils/request-util';

interface RequestQueryParamsOptions {
  dms: Signal<string[]>;
  riss: Signal<Riss[]>;
  communities: Signal<Community[]>;
  healthFacilities: Signal<HealthFacility[]>;
  aproximateCostBounds: Signal<Range<number>>;
  roomsToExpandBounds: Signal<Range<number>>;
}

export function injectRequestQueryParams({
  dms,
  riss,
  communities,
  healthFacilities,
  aproximateCostBounds,
  roomsToExpandBounds,
}: RequestQueryParamsOptions) {
  const queryParams = injectQueryParams(
    {
      search: stringParam({ defaultValue: '' }),
      dms: arrayParam({ defaultValue: [], allowedValues: dms }),
      riss: arrayParam({
        defaultValue: [],
        allowedValues: () => riss().map(({ id }) => id),
      }),
      communities: arrayParam({
        defaultValue: [],
        allowedValues: () => communities().map(({ id }) => id),
      }),
      healthFacilities: arrayParam({
        defaultValue: [],
        allowedValues: () => healthFacilities().map(({ id }) => id),
      }),
      minAproximateCost: decimalParam({
        min: () => aproximateCostBounds().min,
        max: () => aproximateCostBounds().max,
      }),
      maxAproximateCost: decimalParam({
        min: () => aproximateCostBounds().min,
        max: () => aproximateCostBounds().max,
      }),
      minRoomsToExpand: intParam({
        min: () => roomsToExpandBounds().min,
        max: () => roomsToExpandBounds().max,
      }),
      maxRoomsToExpand: intParam({
        min: () => roomsToExpandBounds().min,
        max: () => roomsToExpandBounds().max,
      }),
      minRequestedDate: stringParam({ defaultValue: '' }),
      maxRequestedDate: stringParam({ defaultValue: '' }),
    },
    {
      refine: (state) => {
        const normalizedRiss = normalizeRiss(state.riss, state.dms, riss());
        const normalizedCommunities = normalizeCommunities(
          state.communities,
          state.dms,
          normalizedRiss,
          communities(),
        );
        const aproximateCost = normalizeRange({
          min: state.minAproximateCost,
          max: state.maxAproximateCost,
        });
        const roomsToExpand = normalizeRange({
          min: state.minRoomsToExpand,
          max: state.maxRoomsToExpand,
        });
        const from = isIsoDate(state.minRequestedDate) ? state.minRequestedDate : '';
        const to = isIsoDate(state.maxRequestedDate) ? state.maxRequestedDate : '';
        const isInverted = !!from && !!to && from > to;
        return {
          ...state,
          riss: normalizedRiss,
          communities: normalizedCommunities,
          healthFacilities: normalizeHealthFacilities(
            state.healthFacilities,
            healthFacilities(),
            state.dms,
            normalizedRiss,
            normalizedCommunities,
          ),
          minAproximateCost: aproximateCost.min,
          maxAproximateCost: aproximateCost.max,
          minRoomsToExpand: roomsToExpand.min,
          maxRoomsToExpand: roomsToExpand.max,
          minRequestedDate: isInverted ? to : from,
          maxRequestedDate: isInverted ? from : to,
        };
      },
    },
  );

  const clean = () =>
    queryParams.patch({
      search: '',
      dms: [],
      riss: [],
      communities: [],
      healthFacilities: [],
      minAproximateCost: null,
      maxAproximateCost: null,
      minRoomsToExpand: null,
      maxRoomsToExpand: null,
      minRequestedDate: '',
      maxRequestedDate: '',
    });

  return { ...queryParams, clean };
}
