export function toDate(value: string) {
  return new Date(`${value}T00:00`);
}

export function toIsoDate(date: Date) {
  return date.toLocaleDateString('en-CA');
}

export function toDisplayDate(date: Date) {
  return date.toLocaleDateString('es-GT', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function parseDisplayDate(value: string) {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value.trim());
  if (!match) {
    return null;
  }
  const [day, month, year] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  const isExact =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return isExact ? date : null;
}
