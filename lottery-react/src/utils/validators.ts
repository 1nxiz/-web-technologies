export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

export const notEmpty = (s: string) => s.trim().length > 1;

export const isIsoDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);
