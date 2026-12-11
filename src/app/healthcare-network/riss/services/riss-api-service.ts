import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { Riss, RissData, RissQueryParams } from '../types/riss-types';
import { toHttpQueryParams } from '../../../shared/utils/http-params-util';
import { Paged } from '../../../shared/types/pagination-types';

const RISS_API = `${environment.BASE_API}/v1/riss`;

@Service()
export class RissApiService {
  private readonly httpClient = inject(HttpClient);

  public get(id: string) {
    return this.httpClient.get<Riss>(`${RISS_API}/${id}`);
  }

  public create(data: RissData) {
    return this.httpClient.post<Riss>(RISS_API, data);
  }

  public update(id: string, data: Partial<RissData>) {
    return this.httpClient.patch<Riss>(`${RISS_API}/${id}`, data);
  }

  public getAll(filters?: RissQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<Paged<Riss>>(RISS_API, { params });
  }
}
