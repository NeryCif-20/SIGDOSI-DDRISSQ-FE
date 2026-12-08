import { keepPreviousData, queryOptions, skipToken } from '@tanstack/angular-query';
import { FileOptions } from '../types/file-types';
import { fileKeys } from './file-keys';
import { inject } from '@angular/core';
import { FileService } from '../services/file-service';
import { firstValueFrom } from 'rxjs';

const STALE_TIME = 1000 * 60 * 10;

const DEFAULT_FILE_OPTIONS: FileOptions = {
  disposition: 'INLINE',
};

export function injectFileQueries() {
  const fileService = inject(FileService);

  const access = (path?: string, options: FileOptions = DEFAULT_FILE_OPTIONS) =>
    queryOptions({
      queryKey: path ? fileKeys.access(path, options) : fileKeys.accessDisabled(),
      queryFn: path ? () => firstValueFrom(fileService.access(path, options)) : skipToken,
      staleTime: STALE_TIME,
      placeholderData: path ? keepPreviousData : undefined,
    });

  const accessDisabled = () =>
    queryOptions({
      queryKey: fileKeys.accessDisabled(),
      queryFn: skipToken,
    });

  return {
    access,
    accessDisabled,
  };
}
