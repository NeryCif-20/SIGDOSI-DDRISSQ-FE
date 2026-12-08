export function isImage(mimeType?: string) {
  return mimeType?.startsWith('image/') ?? false;
}

export function getFileExtensionLabel(mimeType?: string) {
  const subtype = mimeType?.split('/')[1]?.toLowerCase();
  if (!subtype) {
    return 'ARCHIVO';
  }
  const types: Record<string, string> = {
    jpeg: 'JPG',
    'svg+xml': 'SVG',
    plain: 'TXT',
    msword: 'DOC',
    'vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
  };
  return types[subtype] ?? subtype.toUpperCase();
}

export function formatFileSize(bytes?: number) {
  if (bytes == null || !Number.isFinite(bytes) || bytes < 0) {
    return '0 B';
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 ** 2) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}
