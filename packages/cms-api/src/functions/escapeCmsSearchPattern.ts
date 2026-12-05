/** Regular expression matching SQL LIKE/ILIKE wildcard and escape characters / Регулярное выражение для поиска спецсимволов шаблонов SQL LIKE/ILIKE */
const REGEXP_SEARCH_PATTERN = /[\\%_]/g

/**
 * Escapes SQL LIKE/ILIKE wildcard characters in a CMS search term.
 *
 * Экранирует спецсимволы шаблонов SQL LIKE/ILIKE в поисковой строке CMS.
 * @param value Raw search text / Исходная поисковая строка
 * @returns Escaped LIKE pattern value / Экранированная строка для шаблона LIKE
 */
export function escapeCmsSearchPattern(value: string): string {
  return value.replace(REGEXP_SEARCH_PATTERN, '\\$&')
}
