import type { CmsSeedResult } from '@dxtmisha/cms-api'

/** Path matcher rule for Nitro CSRF middleware (`string` prefix or `RegExp`) / Правило сопоставления пути для CSRF-защиты Nitro (строковый префикс или `RegExp`) */
export type CmsNitroCsrfPathRule = string | RegExp

/**
 * Configuration options for Nitro CSRF `Origin`/`Referer` protection /
 * Опции конфигурации для CSRF-защиты Nitro по заголовкам `Origin`/`Referer`
 */
export interface CmsNitroCsrfOptions {
  /** Explicitly allowed request origins (e.g. `['https://admin.example.com']`) / Явно разрешённые origin запросов (например, `['https://admin.example.com']`) */
  allowedOrigins?: readonly string[]
  /** Whether to allow matching the request `Host` / `X-Forwarded-Host` header when `allowedOrigins` is omitted (defaults to `true`) / Разрешать ли совпадение с `Host` / `X-Forwarded-Host`, если `allowedOrigins` не задан (по умолчанию `true`) */
  allowSameHost?: boolean
  /** Whether to block explicit `Sec-Fetch-Site: cross-site` requests when the origin is not in `allowedOrigins` (defaults to `true`) / Блокировать ли запросы с `Sec-Fetch-Site: cross-site`, если origin не входит в `allowedOrigins` (по умолчанию `true`) */
  checkSecFetchSite?: boolean
  /** Optional pathnames to protect; when specified, only matching paths are checked / Необязательные пути для защиты; если заданы, проверяются только совпадающие пути */
  includePaths?: readonly CmsNitroCsrfPathRule[]
  /** Optional pathnames exempt from CSRF validation (e.g. webhooks) / Необязательные пути, исключённые из проверки CSRF (например, вебхуки) */
  excludePaths?: readonly CmsNitroCsrfPathRule[]
  /** Custom HTTP 403 error message on CSRF mismatch / Пользовательское сообщение ошибки HTTP 403 при несоответствии CSRF */
  message?: string
}

/**
 * Configuration options for initializing the CMS Nitro plugin /
 * Опции конфигурации для инициализации плагина CMS для Nitro
 */
export interface CmsNitroOptions {
  /** PostgreSQL connection string / Строка подключения PostgreSQL */
  connectionString?: string
  /** Optional CSRF protection setup (`true` for defaults or custom `CmsNitroCsrfOptions`) / Необязательная настройка CSRF-защиты (`true` для параметров по умолчанию или объект `CmsNitroCsrfOptions`) */
  csrf?: boolean | CmsNitroCsrfOptions
}

/**
 * Configuration options for running the standalone CMS seed utility /
 * Опции конфигурации для запуска автономного заполнения базы данных CMS
 */
export interface CmsNitroSeedOptions extends CmsNitroOptions {
  /** Optional cleanup callback invoked after seeding completes / Необязательный обработчик закрытия соединения после завершения заполнения */
  onClose?: () => Promise<void> | void
}

/**
 * Result of initializing CMS database records in Nitro /
 * Результат инициализации базовых записей базы данных CMS в Nitro
 */
export type CmsNitroInitResult = CmsSeedResult
