import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { Paged } from '../../../shared/types/pagination-types';
import { toHttpQueryParams } from '../../../shared/utils/http-params-util';
import {
  HealthFacility,
  HealthFacilityFiltersResponse,
  HealthFacilityPayload,
  HealthFacilityQueryParams,
} from '../types/health-facility-types';

const HEALTH_FACILITY_API = `${environment.BASE_API}/v1/health-facilities`;

@Service()
export class HealthFacilityApiService {
  private readonly httpClient = inject(HttpClient);

  public get(id: string) {
    return this.httpClient.get<HealthFacility>(`${HEALTH_FACILITY_API}/${id}`);
  }

  public create(data: HealthFacilityPayload) {
    return this.httpClient.post<HealthFacility>(HEALTH_FACILITY_API, data);
  }

  public update(id: string, data: Partial<HealthFacilityPayload>) {
    return this.httpClient.patch<HealthFacility>(`${HEALTH_FACILITY_API}/${id}`, data);
  }

  public getAll(filters?: HealthFacilityQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<Paged<HealthFacility>>(HEALTH_FACILITY_API, { params });
  }

  public getFilters() {
    const url = `${HEALTH_FACILITY_API}/filters`;
    return this.httpClient.get<HealthFacilityFiltersResponse>(url);
  }
}
