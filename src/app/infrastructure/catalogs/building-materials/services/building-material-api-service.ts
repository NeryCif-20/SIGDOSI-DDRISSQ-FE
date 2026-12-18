import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import {
  BuildingMaterial,
  BuildingMaterialData,
  BuildingMaterialQueryParams,
} from '../types/building-material-types';
import { toHttpQueryParams } from '../../../../shared/utils/http-params-util';
import { Paged } from '../../../../shared/types/pagination-types';

const BUILDING_MATERIAL_API = `${environment.BASE_API}/v1/building-materials`;

@Service()
export class BuildingMaterialApiService {
  private readonly httpClient = inject(HttpClient);

  public get(id: string) {
    return this.httpClient.get<BuildingMaterial>(`${BUILDING_MATERIAL_API}/${id}`);
  }

  public create(data: BuildingMaterialData) {
    return this.httpClient.post<BuildingMaterial>(BUILDING_MATERIAL_API, data);
  }

  public update(id: string, data: Partial<BuildingMaterialData>) {
    return this.httpClient.patch<BuildingMaterial>(`${BUILDING_MATERIAL_API}/${id}`, data);
  }

  public getAll(filters?: BuildingMaterialQueryParams) {
    const params = toHttpQueryParams(filters ?? {});
    return this.httpClient.get<Paged<BuildingMaterial>>(BUILDING_MATERIAL_API, { params });
  }
}
