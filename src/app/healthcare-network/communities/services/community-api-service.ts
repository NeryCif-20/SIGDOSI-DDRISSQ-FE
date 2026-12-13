import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { Paged } from '../../../shared/types/pagination-types';
import { toHttpQueryParams } from '../../../shared/utils/http-params-util';
import {
  Community,
  CommunityData,
  CommunityFiltersResponse,
  CommunityQueryParams,
} from '../types/community-types';

const COMMUNITY_API = `${environment.BASE_API}/v1/communities`;

@Service()
export class CommunityApiService {
  private readonly httpClient = inject(HttpClient);

  public get(id: string) {
    return this.httpClient.get<Community>(`${COMMUNITY_API}/${id}`);
  }

  public create(data: CommunityData) {
    return this.httpClient.post<Community>(COMMUNITY_API, data);
  }

  public update(id: string, data: Partial<CommunityData>) {
    return this.httpClient.patch<Community>(`${COMMUNITY_API}/${id}`, data);
  }

  public getAll(filters?: CommunityQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<Paged<Community>>(COMMUNITY_API, { params });
  }

  public getFilters() {
    const url = `${COMMUNITY_API}/filters`;
    return this.httpClient.get<CommunityFiltersResponse>(url);
  }
}
