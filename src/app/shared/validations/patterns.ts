export const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,}$/;

export const UUID_V7_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const CUI_PATTERN = /^\d{13}$/;

export const PHONE_NUMBER_PATTERN = /^\d{8}$/;

export const INTEGER_PATTERN = /^-?\d+$/;

export const DECIMAL_PATTERN = /^-?\d+(\.\d+)?$/;

export const INVALID_URL_CHARS = /[\s\p{Cc}\\]/u;

export const URL_SCHEME_PATTERN = /^[a-z][a-z\d+.-]*:/i;
