/*
  Jezici u meniju. `code` je BCP 47 oznaka (ide u <html lang>), `flag` je ISO kod države za zastavicu.
  Redoslijed ovdje je redoslijed u padajućem meniju.
*/
export const languages = [
  { code: 'en', name: 'English', flag: 'GB' },
  { code: 'de', name: 'Deutsch', flag: 'DE' },
  { code: 'fr', name: 'Français', flag: 'FR' },
  { code: 'it', name: 'Italiano', flag: 'IT' },
  { code: 'es', name: 'Español', flag: 'ES' },
  { code: 'pt', name: 'Português', flag: 'PT' },
  { code: 'nl', name: 'Nederlands', flag: 'NL' },
  { code: 'pl', name: 'Polski', flag: 'PL' },
  { code: 'cs', name: 'Čeština', flag: 'CZ' },
  { code: 'sk', name: 'Slovenčina', flag: 'SK' },
  { code: 'sl', name: 'Slovenščina', flag: 'SI' },
  { code: 'hr', name: 'Hrvatski', flag: 'HR' },
  { code: 'bs', name: 'Bosanski', flag: 'BA' },
  { code: 'sr', name: 'Srpski', flag: 'RS' },
  { code: 'cnr', name: 'Crnogorski', flag: 'ME' },
  { code: 'mk', name: 'Македонски', flag: 'MK' },
  { code: 'sq', name: 'Shqip', flag: 'AL' },
  { code: 'bg', name: 'Български', flag: 'BG' },
  { code: 'ro', name: 'Română', flag: 'RO' },
  { code: 'hu', name: 'Magyar', flag: 'HU' },
  { code: 'el', name: 'Ελληνικά', flag: 'GR' },
  { code: 'tr', name: 'Türkçe', flag: 'TR' },
  { code: 'da', name: 'Dansk', flag: 'DK' },
  { code: 'sv', name: 'Svenska', flag: 'SE' },
  { code: 'nb', name: 'Norsk', flag: 'NO' },
  { code: 'fi', name: 'Suomi', flag: 'FI' },
  { code: 'is', name: 'Íslenska', flag: 'IS' },
  { code: 'et', name: 'Eesti', flag: 'EE' },
  { code: 'lv', name: 'Latviešu', flag: 'LV' },
  { code: 'lt', name: 'Lietuvių', flag: 'LT' },
  { code: 'uk', name: 'Українська', flag: 'UA' },
  { code: 'ru', name: 'Русский', flag: 'RU' },
  { code: 'ga', name: 'Gaeilge', flag: 'IE' },
  { code: 'mt', name: 'Malti', flag: 'MT' },
  { code: 'zh', name: '中文', flag: 'CN' },
] as const

export type LangCode = (typeof languages)[number]['code']
export const defaultLang: LangCode = 'en'

export function isLang(value: unknown): value is LangCode {
  return languages.some((l) => l.code === value)
}
