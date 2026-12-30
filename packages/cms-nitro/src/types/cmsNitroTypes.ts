import type {
  CmsAuthConfig,
  CmsDbInstance,
  CmsApiInitOptions,
  CmsSeedResult
} from '@dxtmisha/cms-api'
import type { NitroModule } from 'nitro/types'
import type { Plugin } from 'vite'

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
  /** Optional pathnames to protect (defaults to `['/api']`; pass `[]` to check all paths) / Необязательные пути для защиты (по умолчанию `['/api']`; передайте `[]` для проверки всех путей) */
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
export interface CmsNitroOptions extends CmsApiInitOptions {
  /** Optional CSRF protection setup (`true` for defaults or custom `CmsNitroCsrfOptions`) / Необязательная настройка CSRF-защиты (`true` для параметров по умолчанию или объект `CmsNitroCsrfOptions`) */
  csrf?: boolean | CmsNitroCsrfOptions
}

/**
 * Result of initializing CMS database records in Nitro /
 * Результат инициализации базовых записей базы данных CMS в Nitro
 */
export type CmsNitroInitResult = CmsSeedResult

/**
 * Base path configuration shared across CMS Nitro classes /
 * Базовая конфигурация пути URL, общая для классов CMS Nitro
 */
export interface CmsNitroBasePathConfig {
  /** Base URL path prefix for CMS routes (defaults to `'/api/cms'`) / Базовый префикс URL для маршрутов CMS (по умолчанию `'/api/cms'`) */
  basePath?: string | null
}

/**
 * Runtime configuration structure stored under `runtimeConfig.cms` in Nitro /
 * Структура runtime-конфигурации, сохраняемой в `runtimeConfig.cms` в Nitro
 */
export interface CmsNitroRuntimeConfig extends CmsNitroBasePathConfig {
  /** Optional public base URL where the CMS UI is hosted / Необязательный публичный базовый URL интерфейса CMS */
  baseUrl?: string
  /** Optional PostgreSQL connection string (prefer `DATABASE_URL` or `NITRO_CMS_CONNECTION_STRING` at runtime) / Необязательная строка подключения PostgreSQL (в runtime предпочтительнее `DATABASE_URL` или `NITRO_CMS_CONNECTION_STRING`) */
  connectionString?: string
  /** Optional CSRF protection setup (`true` for defaults or custom `CmsNitroCsrfOptions`) / Необязательная настройка CSRF-защиты (`true` для параметров по умолчанию или объект `CmsNitroCsrfOptions`) */
  csrf?: boolean | CmsNitroCsrfOptions
}

/**
 * Configuration options for the CMS Nitro Vite plugin /
 * Опции конфигурации Vite-плагина CMS для Nitro
 */
export interface CmsNitroVitePluginOptions extends CmsNitroRuntimeConfig {
  /** Whether to auto-register the CMS Nitro runtime plugin (defaults to `true`) / Автоматически регистрировать runtime-плагин CMS Nitro (по умолчанию `true`) */
  plugin?: boolean
}

/**
 * Base configuration options for CMS Nitro route handlers /
 * Базовые опции конфигурации для обработчиков маршрутов CMS Nitro
 */
export interface CmsNitroHandlerOptions {
  /** Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS */
  databaseInstance?: CmsDbInstance
}

/**
 * Configuration options for CMS Nitro authentication route handlers /
 * Опции конфигурации для обработчиков маршрутов аутентификации CMS Nitro
 */
export interface CmsNitroAuthHandlerOptions extends CmsNitroHandlerOptions {
  /** Optional `CmsAuth` configuration overrides / Необязательные настройки `CmsAuth` */
  authConfig?: CmsAuthConfig
}

/**
 * Configuration options for `CmsNitroRouter` /
 * Опции конфигурации для `CmsNitroRouter`
 */
export interface CmsNitroRouterOptions extends CmsNitroRuntimeConfig, CmsNitroAuthHandlerOptions {}

/**
 * Vite plugin instance extended with a Nitro module configuration hook /
 * Экземпляр Vite-плагина, расширенный модулем конфигурации Nitro
 */
export interface CmsNitroVitePlugin extends Plugin {
  /** Nitro module registration hook / Хук регистрации модуля Nitro */
  nitro: NitroModule
}

/** Package name for CMS Nitro integration / Имя пакета интеграции CMS для Nitro */
export const CMS_NITRO_PACKAGE_NAME = '@dxtmisha/cms-nitro'

/** Package subpath export for the catch-all Nitro handler / Подпуть экспорта пакета для единого обработчика Nitro */
export const CMS_NITRO_HANDLER_ID = `${CMS_NITRO_PACKAGE_NAME}/handler`

/** Package subpath export for the Nitro runtime plugin / Подпуть экспорта пакета для runtime-плагина Nitro */
export const CMS_NITRO_PLUGIN_ID = `${CMS_NITRO_PACKAGE_NAME}/plugin`

/** Vite plugin name for CMS Nitro integration / Имя Vite-плагина интеграции CMS для Nitro */
export const CMS_NITRO_VITE_PLUGIN_NAME = 'cms-ui-nitro-vite-plugin'

/** Default base URL path prefix for CMS API routes / Базовый префикс URL по умолчанию для API-маршрутов CMS */
export const CMS_NITRO_DEFAULT_BASE_PATH = '/api/cms'

declare module 'nitro/types' {
  interface NitroRuntimeConfig {
    /** CMS runtime configuration / Runtime-конфигурация CMS */
    cms?: CmsNitroRuntimeConfig
  }
}
