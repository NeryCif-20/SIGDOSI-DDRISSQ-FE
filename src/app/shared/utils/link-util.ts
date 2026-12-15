import { INVALID_URL_CHARS, URL_SCHEME_PATTERN } from '../validations/patterns';

const ALLOWED_PROTOCOLS: ReadonlySet<string> = new Set(['https:', 'http:', 'mailto:', 'tel:']);

export function isAllowedLink(value: string): boolean {
  if (!value || INVALID_URL_CHARS.test(value)) {
    return false;
  }
  try {
    const url = new URL(value);
    if (!ALLOWED_PROTOCOLS.has(url.protocol)) {
      return false;
    }
    if (url.username || url.password) {
      return false;
    }
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      return Boolean(url.hostname);
    }
    return Boolean(url.pathname);
  } catch {
    return false;
  }
}

export function normalizeLink(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || trimmed.startsWith('/')) {
    return null;
  }
  const hasScheme = URL_SCHEME_PATTERN.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;
  return isAllowedLink(candidate) ? candidate : null;
}
