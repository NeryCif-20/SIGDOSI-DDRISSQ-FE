import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { Paged } from '../../../shared/types/pagination-types';
import { toHttpQueryParams } from '../../../shared/utils/http-params-util';
import {
  Request,
  RequestFiltersResponse,
  RequestPayload,
  RequestQueryParams,
} from '../types/request-types';

const REQUEST_API = `${environment.BASE_API}/v1/requests`;

@Service()
export class RequestApiService {
  private readonly httpClient = inject(HttpClient);

  public get(id: string) {
    return this.httpClient.get<Request>(`${REQUEST_API}/${id}`);
  }

  public create(data: RequestPayload) {
    return this.httpClient.post<Request>(REQUEST_API, data);
  }

  public update(id: string, data: Partial<RequestPayload>) {
    return this.httpClient.patch<Request>(`${REQUEST_API}/${id}`, data);
  }

  public delete(id: string) {
    return this.httpClient.delete<void>(`${REQUEST_API}/${id}`);
  }

  public getAll(filters: RequestQueryParams) {
    const params = toHttpQueryParams(filters);
    return this.httpClient.get<Paged<Request>>(REQUEST_API, { params });
  }

  public getFilters() {
    const url = `${REQUEST_API}/filters`;
    return this.httpClient.get<RequestFiltersResponse>(url);
  }
}
