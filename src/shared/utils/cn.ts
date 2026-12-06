export type ClassValue = string | false | null | undefined | 0

/** Tiny class-name joiner (no dependency needed). */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ')
}
