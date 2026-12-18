import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { Paged } from '../../../../shared/types/pagination-types';
import { toHttpQueryParams } from '../../../../shared/utils/http-params-util';
import { PlanType, PlanTypeData, PlanTypeQueryParams } from '../types/plan-type-types';

const PLAN_TYPE_API = `${environment.BASE_API}/v1/plan-types`;

@Service()
export class PlanTypeApiService {
  private readonly httpClient = inject(HttpClient);

  public get(id: string) {
    return this.httpClient.get<PlanType>(`${PLAN_TYPE_API}/${id}`);
  }

  public create(data: PlanTypeData) {
    return this.httpClient.post<PlanType>(PLAN_TYPE_API, toRequestBody(data));
  }

  public update(id: string, data: Partial<PlanTypeData>) {
    return this.httpClient.patch<PlanType>(`${PLAN_TYPE_API}/${id}`, toRequestBody(data));
  }

  public getAll(filters?: PlanTypeQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<Paged<PlanType>>(PLAN_TYPE_API, { params });
  }
}

// El backend rechaza `description` en blanco (@NullableNotBlank): se omite si está vacía.
function toRequestBody({ description, ...data }: Partial<PlanTypeData>) {
  return { ...data, description: description?.trim() ? description : undefined };
}
