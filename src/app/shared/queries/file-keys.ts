import { FileOptions } from '../types/file-types';

export const fileKeys = {
  all: ['files'] as const,
  accesses: () => [...fileKeys.all, 'access'] as const,
  access: (path: string, options: FileOptions) => [...fileKeys.accesses(), path, options] as const,
  accessDisabled: () => [...fileKeys.accesses(), 'disabled'] as const,
};
