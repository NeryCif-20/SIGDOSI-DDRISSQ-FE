import { SchemaPath, validate } from '@angular/forms/signals';
import { formatFileSize } from '../utils/file-util';

interface FileValidatorOptions {
  message?: string;
}

export function fileNotEmpty(path: SchemaPath<File[]>, options?: FileValidatorOptions): void {
  validate(path, ({ value }) => {
    const file = value().find(({ size }) => size === 0);
    if (file) {
      return {
        kind: 'fileEmpty',
        message: options?.message || `"${file.name}" está vacío`,
      };
    }
    return null;
  });
}

export function fileTypes(
  path: SchemaPath<File[]>,
  mimeTypes: readonly string[],
  options?: FileValidatorOptions,
): void {
  validate(path, ({ value }) => {
    const file = value().find(({ type }) => type !== '' && !mimeTypes.includes(type));
    if (file) {
      return {
        kind: 'fileType',
        message: options?.message || `"${file.name}" no es un tipo de archivo permitido`,
      };
    }
    return null;
  });
}

export function fileMaxSize(
  path: SchemaPath<File[]>,
  maxBytes: number,
  options?: FileValidatorOptions,
): void {
  validate(path, ({ value }) => {
    const file = value().find(({ size }) => size > maxBytes);
    if (file) {
      return {
        kind: 'fileMaxSize',
        message:
          options?.message ||
          `"${file.name}" supera el tamaño máximo permitido de ${formatFileSize(maxBytes)}`,
      };
    }
    return null;
  });
}
