// lib/date-locale.ts
// Locale de date-fns por idioma (para `format(date, pattern, { locale })`).
import type { Locale as DateFnsLocale } from "date-fns"
import { de, enGB, es, fr, it } from "date-fns/locale"
import { getLanguage, type Language } from "./i18n"

const DATE_FNS_LOCALES: Record<Language, DateFnsLocale> = {
  es,
  en: enGB,
  fr,
  de,
  it,
}

export function dateFnsLocale(locale: string | undefined | null): DateFnsLocale {
  return DATE_FNS_LOCALES[getLanguage(locale)]
}
