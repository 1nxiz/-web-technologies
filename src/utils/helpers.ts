export const generateId = (): string =>
  Date.now().toString(36) + Math.random().toString(36).substring(2, 7);


export function yearIsValid(year: number): boolean {
  return /^[1-2]\d{3}$/.test(String(year));
}


export function isNumericString(value: string): boolean {
  return /^\d+$/.test(value);
}


export function paginate<T>(items: T[], page: number, perPage = 5): T[] {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}
