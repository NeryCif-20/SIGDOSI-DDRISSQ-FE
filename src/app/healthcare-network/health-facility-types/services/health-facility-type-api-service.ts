import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import {
  HealthFacilityType,
  HealthFacilityTypeData,
  HealthFacilityTypeQueryParams,
} from '../types/health-facility-type-types';
import { toHttpQueryParams } from '../../../shared/utils/http-params-util';
import { Paged } from '../../../shared/types/pagination-types';

const HEALTH_FACILITY_TYPE_API = `${environment.BASE_API}/v1/health-facility-types`;

@Service()
export class HealthFacilityTypeApiService {
  private readonly httpClient = inject(HttpClient);

  public get(id: string) {
    return this.httpClient.get<HealthFacilityType>(`${HEALTH_FACILITY_TYPE_API}/${id}`);
  }

  public create(data: HealthFacilityTypeData) {
    return this.httpClient.post<HealthFacilityType>(HEALTH_FACILITY_TYPE_API, data);
  }

  public update(id: string, data: Partial<HealthFacilityTypeData>) {
    return this.httpClient.patch<HealthFacilityType>(`${HEALTH_FACILITY_TYPE_API}/${id}`, data);
  }

  public getAll(filters?: HealthFacilityTypeQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<Paged<HealthFacilityType>>(HEALTH_FACILITY_TYPE_API, { params });
  }
}
