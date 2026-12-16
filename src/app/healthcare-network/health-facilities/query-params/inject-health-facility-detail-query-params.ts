import { injectQueryParams } from '../../../shared/query-params/inject-query-params';
import { arrayParam } from '../../../shared/query-params/query-param-codecs';
import { DEFAULT_HEALTH_FACILITY_TAB, HEALTH_FACILITY_TABS } from '../types/health-facility-types';

export function injectHealthFacilityDetailQueryParams() {
  return injectQueryParams({
    tab: arrayParam({
      defaultValue: [DEFAULT_HEALTH_FACILITY_TAB],
      allowedValues: HEALTH_FACILITY_TABS,
    }),
  });
}
