/** Месяцы с нуля. Если from больше to, сезон переходит через Новый год. */
export function inSeason({ from, to }: { from: number; to: number }, month: number) {
  return from <= to ? month >= from && month <= to : month >= from || month <= to
}
