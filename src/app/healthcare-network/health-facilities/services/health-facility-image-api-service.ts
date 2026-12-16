import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { toFormData } from '../../../shared/utils/form-data-util';
import { HealthFacilityImage, HealthFacilityImageData } from '../types/health-facility-image-types';

const HEALTH_FACILITY_API = `${environment.BASE_API}/v1/health-facilities`;

@Service()
export class HealthFacilityImageApiService {
  private readonly httpClient = inject(HttpClient);

  public getAll(healthFacilityId: string) {
    return this.httpClient.get<HealthFacilityImage[]>(this.url(healthFacilityId));
  }

  public create(healthFacilityId: string, data: HealthFacilityImageData) {
    return this.httpClient.post<HealthFacilityImage>(this.url(healthFacilityId), toFormData(data));
  }

  public delete(healthFacilityId: string, imageId: string) {
    return this.httpClient.delete<void>(`${this.url(healthFacilityId)}/${imageId}`);
  }

  private url(healthFacilityId: string) {
    return `${HEALTH_FACILITY_API}/${healthFacilityId}/images`;
  }
}
