import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { toHttpQueryParams } from '../../../../shared/utils/http-params-util';
import {
  FacilityElement,
  FacilityElementPayload,
  FacilityElementQueryParams,
} from '../types/facility-element-types';

const HEALTH_FACILITY_API = `${environment.BASE_API}/v1/health-facilities`;

@Service()
export class FacilityElementApiService {
  private readonly httpClient = inject(HttpClient);

  public getAll(healthFacilityId: string, filters?: FacilityElementQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<FacilityElement[]>(this.url(healthFacilityId), { params });
  }

  public create(healthFacilityId: string, payload: FacilityElementPayload) {
    return this.httpClient.post<FacilityElement>(this.url(healthFacilityId), payload);
  }

  public update(healthFacilityId: string, id: string, payload: Partial<FacilityElementPayload>) {
    return this.httpClient.patch<FacilityElement>(`${this.url(healthFacilityId)}/${id}`, payload);
  }

  public delete(healthFacilityId: string, id: string) {
    return this.httpClient.delete<void>(`${this.url(healthFacilityId)}/${id}`);
  }

  private url(healthFacilityId: string) {
    return `${HEALTH_FACILITY_API}/${healthFacilityId}/facility-elements`;
  }
}
