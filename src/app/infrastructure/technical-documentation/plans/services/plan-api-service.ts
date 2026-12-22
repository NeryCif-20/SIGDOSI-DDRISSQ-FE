import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { toFormData } from '../../../../shared/utils/form-data-util';
import { toHttpQueryParams } from '../../../../shared/utils/http-params-util';
import { Plan, PlanPayload, PlanQueryParams } from '../types/plan-types';

const HEALTH_FACILITY_API = `${environment.BASE_API}/v1/health-facilities`;

@Service()
export class PlanApiService {
  private readonly httpClient = inject(HttpClient);

  public getAll(healthFacilityId: string, filters?: PlanQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<Plan[]>(this.url(healthFacilityId), { params });
  }

  public create(healthFacilityId: string, payload: PlanPayload) {
    return this.httpClient.post<Plan>(this.url(healthFacilityId), toFormData(payload));
  }

  public update(healthFacilityId: string, id: string, payload: Partial<PlanPayload>) {
    return this.httpClient.patch<Plan>(`${this.url(healthFacilityId)}/${id}`, toFormData(payload));
  }

  public delete(healthFacilityId: string, id: string) {
    return this.httpClient.delete<void>(`${this.url(healthFacilityId)}/${id}`);
  }

  private url(healthFacilityId: string) {
    return `${HEALTH_FACILITY_API}/${healthFacilityId}/plans`;
  }
}
