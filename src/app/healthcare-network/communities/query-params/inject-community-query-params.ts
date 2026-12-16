import { Signal } from '@angular/core';
import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import { arrayParam, intParam, stringParam } from '../../../shared/query-params/query-param-codecs';
import { PageQueryParamsOptions } from '../../../shared/types/pagination-types';
import { Range } from '../../../shared/types/range-types';
import { normalizeRange } from '../../../shared/utils/range-util';
import { Riss } from '../../riss/types/riss-types';
import { normalizeRiss } from '../../riss/utils/riss-util';
import { COMMUNITY_SORT_VALUES } from '../types/community-types';

interface CommunityQueryParamsOptions extends PageQueryParamsOptions {
  dms: Signal<string[]>;
  riss: Signal<Riss[]>;
  populationBounds: Signal<Range<number>>;
}

export function injectCommunityQueryParams({
  dms,
  riss,
  populationBounds,
  pageSizes,
  defaultPage,
}: CommunityQueryParamsOptions) {
  const queryParams = injectQueryParams(
    {
      search: stringParam({ defaultValue: '' }),
      territory: intParam({ min: 1, max: 25 }),
      sector: stringParam({ defaultValue: '' }),
      minPopulation: intParam({
        min: () => populationBounds().min,
        max: () => populationBounds().max,
      }),
      maxPopulation: intParam({
        min: () => populationBounds().min,
        max: () => populationBounds().max,
      }),
      dms: arrayParam({ defaultValue: [], allowedValues: dms }),
      riss: arrayParam({
        defaultValue: [],
        allowedValues: () => riss().map(({ id }) => id),
      }),
      sort: arrayParam({ defaultValue: [], allowedValues: COMMUNITY_SORT_VALUES }),
      page: intParam({ min: defaultPage, defaultValue: defaultPage }),
      size: intParam({
        min: pageSizes[0],
        max: pageSizes.at(-1),
        defaultValue: pageSizes[0],
      }),
    },
    {
      refine: (state) => {
        const population = normalizeRange({ min: state.minPopulation, max: state.maxPopulation });
        return {
          ...state,
          minPopulation: population.min,
          maxPopulation: population.max,
          riss: normalizeRiss(state.riss, state.dms, riss()),
        };
      },
    },
  );

  const clean = () =>
    queryParams.patch({
      search: '',
      territory: null,
      sector: '',
      minPopulation: null,
      maxPopulation: null,
      dms: [],
      riss: [],
      page: defaultPage,
    });

  return { ...queryParams, clean };
}
