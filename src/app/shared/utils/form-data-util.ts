export interface FormDataOptions {
  arrayFormat?: 'brackets' | 'indices' | 'repeat';
  includeNull?: boolean;
  includeUndefined?: boolean;
  booleanAsNumber?: boolean;
  dateFormat?: 'iso' | 'timestamp';
  formData?: FormData;
  parentKey?: string;
}

const isFile = (v: unknown): v is File => typeof File !== 'undefined' && v instanceof File;

const isBlob = (v: unknown): v is Blob => typeof Blob !== 'undefined' && v instanceof Blob;

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  Object.prototype.toString.call(v) === '[object Object]';

export function toFormData<T extends object>(data: T, options: FormDataOptions = {}): FormData {
  const {
    arrayFormat = 'brackets',
    includeNull = false,
    includeUndefined = false,
    booleanAsNumber = false,
    dateFormat = 'iso',
    formData = new FormData(),
    parentKey,
  } = options;
  const append = (key: string, value: unknown): void => {
    if (value === undefined) {
      if (includeUndefined) formData.append(key, '');
      return;
    }
    if (value === null) {
      if (includeNull) formData.append(key, '');
      return;
    }
    if (isFile(value)) {
      formData.append(key, value, value.name);
      return;
    }
    if (isBlob(value)) {
      formData.append(key, value);
      return;
    }
    if (value instanceof Date) {
      formData.append(
        key,
        dateFormat === 'timestamp' ? String(value.getTime()) : value.toISOString(),
      );
      return;
    }
    if (typeof value === 'boolean') {
      formData.append(key, booleanAsNumber ? (value ? '1' : '0') : String(value));
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        let itemKey: string;
        switch (arrayFormat) {
          case 'indices':
            itemKey = `${key}[${index}]`;
            break;
          case 'repeat':
            itemKey = key;
            break;
          case 'brackets':
          default:
            itemKey = isPlainObject(item) || Array.isArray(item) ? `${key}[${index}]` : `${key}[]`;
        }
        append(itemKey, item);
      });
      return;
    }
    if (isPlainObject(value)) {
      Object.entries(value).forEach(([k, v]) => {
        append(`${key}[${k}]`, v);
      });
      return;
    }
    formData.append(key, String(value));
  };
  if (parentKey) {
    append(parentKey, data);
  } else {
    Object.entries(data).forEach(([key, value]) => append(key, value));
  }
  return formData;
}
