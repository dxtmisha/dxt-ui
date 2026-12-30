import type { CmsApiInitOptions } from '@dxtmisha/cms-api'
import { isString } from '@dxtmisha/functional-basic'

/**
 * Normalizes a PostgreSQL connection string into an object for spreading into `CmsApiInitOptions`.
 * Returns an empty object when the connection string is omitted, not a string, empty, or whitespace-only.
 *
 * Нормализует строку подключения PostgreSQL в объект для передачи через spread в `CmsApiInitOptions`.
 * Возвращает пустой объект, если строка подключения не передана, не является строкой, пуста или состоит только из пробелов.
 * @param connectionString Raw PostgreSQL connection string / Исходная строка подключения PostgreSQL
 * @returns Object with trimmed `connectionString` or an empty object / Объект с обрезанной строкой `connectionString` или пустой объект
 */
export function resolveCmsConnection(
  connectionString?: string | null
): Pick<CmsApiInitOptions, 'connectionString'> {
  if (isString(connectionString)) {
    const trimmed = connectionString.trim()

    if (trimmed.length > 0) {
      return { connectionString: trimmed }
    }
  }

  return {}
}
