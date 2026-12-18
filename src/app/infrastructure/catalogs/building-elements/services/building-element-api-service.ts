import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import {
  BuildingElement,
  BuildingElementData,
  BuildingElementQueryParams,
} from '../types/building-element-types';
import { toHttpQueryParams } from '../../../../shared/utils/http-params-util';
import { Paged } from '../../../../shared/types/pagination-types';

const BUILDING_ELEMENT_API = `${environment.BASE_API}/v1/building-elements`;

@Service()
export class BuildingElementApiService {
  private readonly httpClient = inject(HttpClient);

  public get(id: string) {
    return this.httpClient.get<BuildingElement>(`${BUILDING_ELEMENT_API}/${id}`);
  }

  public create(data: BuildingElementData) {
    return this.httpClient.post<BuildingElement>(BUILDING_ELEMENT_API, data);
  }

  public update(id: string, data: Partial<BuildingElementData>) {
    return this.httpClient.patch<BuildingElement>(`${BUILDING_ELEMENT_API}/${id}`, data);
  }

  public getAll(filters?: BuildingElementQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<Paged<BuildingElement>>(BUILDING_ELEMENT_API, { params });
  }
}
