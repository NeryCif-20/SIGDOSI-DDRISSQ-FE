export const STORAGE_TYPES = ['S3', 'LOCAL'] as const;

export type StorageType = (typeof STORAGE_TYPES)[number];

export const DISPOSITIONS = ['INLINE', 'ATTACHMENT'] as const;

export type Disposition = (typeof DISPOSITIONS)[number];

export interface FileOptions {
  disposition: Disposition;
}

export interface FileResponse {
  url: string;
  type: StorageType;
  contentType: string;
  contentLength: number;
  filename: string;
}

export interface LocalSource {
  type: 'local';
  file: File;
}

export interface RemoteSource {
  type: 'remote';
  path: string;
}

export type Source = LocalSource | RemoteSource;
