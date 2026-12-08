import { inject, Service } from '@angular/core';
import { environment } from '@envs/environment';
import { HttpClient } from '@angular/common/http';
import { FileOptions, FileResponse } from '../types/file-types';
import { toHttpQueryParams } from '../utils/http-params-util';
import { map } from 'rxjs';

const FILES_API = `${environment.BASE_API}/v1/files`;

@Service()
export class FileService {
  private readonly httpClient = inject(HttpClient);

  public access(path: string, options: FileOptions) {
    const params = toHttpQueryParams(options);
    return this.httpClient.post<FileResponse>(FILES_API, { path }, { params }).pipe(
      map((response) => {
        if (response.type === 'LOCAL') {
          const url = `${FILES_API}/${response.url}`;
          return { ...response, url };
        }
        return response;
      }),
    );
  }
}
