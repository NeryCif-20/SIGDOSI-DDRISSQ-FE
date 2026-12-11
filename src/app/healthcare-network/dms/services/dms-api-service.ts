import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { Dms, DmsData, DmsQueryParams } from '../types/dms-types';
import { toHttpQueryParams } from '../../../shared/utils/http-params-util';
import { Paged } from '../../../shared/types/pagination-types';

const DMS_API = `${environment.BASE_API}/v1/dms`;

@Service()
export class DmsApiService {
  private readonly httpClient = inject(HttpClient);

  public get(id: string) {
    return this.httpClient.get<Dms>(`${DMS_API}/${id}`);
  }

  public create(data: DmsData) {
    return this.httpClient.post<Dms>(DMS_API, data);
  }

  public update(id: string, data: Partial<DmsData>) {
    return this.httpClient.patch<Dms>(`${DMS_API}/${id}`, data);
  }

  public getAll(filters?: DmsQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<Paged<Dms>>(DMS_API, { params });
  }
}
