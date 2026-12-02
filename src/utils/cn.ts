type ClassValue = string | false | null | undefined;

/** Junta nomes de classe ignorando valores falsos. */
export function cn(...values: ClassValue[]): string {
  return values.filter((value): value is string => Boolean(value)).join(' ');
}
