import type { CookieOptions } from '@dxtmisha/functional-basic'
import type { CmsSessionItem } from '../classes/tables/CmsSessionItem'
import type { CmsUserItem } from '../classes/tables/CmsUserItem'
import type { CmsSession } from './cmsDbTypes'
import type { CmsUserJson } from './cmsUserTypes'

/** Public session record without token hash / Публичная запись сессии без хэша токена */
export type CmsSessionPublic = Omit<CmsSession, 'tokenHash'>

/** Public session record enriched with current-session marker for active session lists / Публичная запись сессии с флагом текущей сессии для списка активных устройств */
export interface CmsSessionPublicItem extends CmsSessionPublic {
  /** Whether this session corresponds to the caller's active session / Признак того, что эта сессия является текущей сессией пользователя */
  isCurrent: boolean
}

/** Stored rate-limit bucket state for a single authentication key / Сохранённое состояние окна ограничений для одного ключа аутентификации */
export interface CmsAuthRateLimitRecord {
  /** Number of failed attempts recorded in the current window / Количество неудачных попыток в текущем окне */
  attempts: number
  /** Timestamp (ms) when the current attempt window expires / Временная метка (мс) окончания текущего окна попыток */
  windowExpiresAt: number
  /** Optional timestamp (ms) until which attempts are locked out / Необязательная временная метка (мс), до которой действует блокировка */
  lockedUntil?: number
}

/** Rate-limiter configuration for brute-force protection / Конфигурация ограничителя попыток для защиты от перебора */
export interface CmsAuthRateLimitOptions {
  /** Maximum failed attempts allowed within `windowMs` before lockout (defaults to `5`) / Максимум неудачных попыток в пределах `windowMs` до блокировки (по умолчанию `5`) */
  maxAttempts?: number
  /** Attempt tracking window duration in milliseconds (defaults to 15 minutes) / Длительность окна подсчёта попыток в миллисекундах (по умолчанию 15 минут) */
  windowMs?: number
  /** Lockout duration in milliseconds once `maxAttempts` is reached (defaults to 15 minutes) / Длительность блокировки в миллисекундах при достижении `maxAttempts` (по умолчанию 15 минут) */
  lockoutMs?: number
  /** Logical `CmsStorage` group used for rate-limit entries (defaults to `'auth:rate-limit'`) / Логическая группа `CmsStorage` для записей лимитов (по умолчанию `'auth:rate-limit'`) */
  storageGroup?: string
}

/** Result returned when checking or consuming a rate-limit key / Результат проверки или учёта попытки в ограничителе */
export interface CmsAuthRateLimitStatus {
  /** Whether the request is allowed to proceed / Разрешено ли продолжить запрос */
  allowed: boolean
  /** Remaining attempts before lockout / Оставшееся количество попыток до блокировки */
  remaining: number
  /** Retry delay in milliseconds when locked out / Задержка до повторной попытки в миллисекундах при блокировке */
  retryAfterMs: number
  /** Timestamp (ms) until lockout expires if blocked / Временная метка (мс) снятия блокировки при её наличии */
  lockedUntil?: number
}

/** Configuration options for `CmsAuthSession` / Параметры конфигурации `CmsAuthSession` */
export interface CmsAuthSessionConfig {
  /** Session lifetime in milliseconds (defaults to 7 days) / Время жизни сессии в миллисекундах (по умолчанию 7 дней) */
  sessionTtlMs?: number
  /** Whether to enable sliding session expiration on activity (defaults to `true`) / Включить ли скользящее продление срока жизни сессии при активности (по умолчанию `true`) */
  slidingExpiration?: boolean
  /** Minimum elapsed interval in milliseconds before extending a sliding session in DB (defaults to 24 hours) / Минимальный интервал в миллисекундах перед продлением сессии в БД (по умолчанию 24 часа) */
  slidingRefreshThresholdMs?: number
}

/** Optional metadata and behavior flags when creating a server-side session / Необязательные метаданные и флаги при создании серверной сессии */
export interface CmsAuthSessionCreateOptions {
  /** Optional client IP address for session audit / Необязательный IP-адрес клиента для аудита сессии */
  ipAddress?: string | null
  /** Optional client User-Agent string for active session tracking / Необязательный User-Agent клиента для отслеживания активных устройств */
  userAgent?: string | null
  /** Optional custom metadata stored on the created session / Необязательные метаданные создаваемой сессии */
  metadata?: Record<string, unknown>
  /** Whether to update `lastLoginAt` on the user record after creating the session (defaults to `true`) / Обновлять ли поле `lastLoginAt` пользователя после создания сессии (по умолчанию `true`) */
  updateLastLogin?: boolean
}

/** Configuration options for `CmsAuth` / Параметры конфигурации `CmsAuth` */
export interface CmsAuthConfig extends CmsAuthSessionConfig {
  /** Session cookie name (defaults to `'cms_session'`) / Имя cookie сессии (по умолчанию `'cms_session'`) */
  cookieName?: string
  /** Base `CookieStorage` attributes applied to session cookies (defaults to `httpOnly: true, secure: true, sameSite: 'lax', path: '/'`) / Базовые атрибуты `CookieStorage` для cookie сессии (по умолчанию `httpOnly: true, secure: true, sameSite: 'lax', path: '/'`) */
  cookieOptions?: Omit<CookieOptions, 'age'>
  /** Whether to enable brute-force rate limiting on login (defaults to `true`) / Включить ли защиту от перебора паролей при входе (по умолчанию `true`) */
  enableRateLimit?: boolean
  /** Optional rate-limit thresholds / Необязательные пороги ограничения попыток */
  rateLimitOptions?: CmsAuthRateLimitOptions
}

/** Input payload for authenticating an Admin UI user with identifier and password / Входные данные для входа пользователя в Admin UI по идентификатору и паролю */
export interface CmsAuthLoginOptions {
  /** User email or username / Email или логин пользователя */
  identifier: string
  /** Plain-text password / Пароль в открытом виде */
  password: string
  /** Optional client IP address for rate limiting and session audit / Необязательный IP-адрес клиента для лимитов и аудита сессии */
  ipAddress?: string | null
  /** Optional client User-Agent string for active session tracking / Необязательный User-Agent клиента для отслеживания активных устройств */
  userAgent?: string | null
  /** Optional custom metadata stored on the created session / Необязательные метаданные создаваемой сессии */
  metadata?: Record<string, unknown>
}

/** Input payload for resolving an existing session from `CookieStorage` or an explicit token / Входные данные для разрешения текущей сессии из `CookieStorage` или явного токена */
export interface CmsAuthResolveOptions {
  /** Optional explicit opaque session token (overrides `CookieStorage`) / Необязательный явный непрозрачный токен сессии (имеет приоритет над `CookieStorage`) */
  token?: string | null
  /** Whether to skip sliding session extension on this lookup (defaults to `false`) / Пропустить ли скользящее продление сессии при этом запросе (по умолчанию `false`) */
  skipTouch?: boolean
}

/** Serialized authenticated session payload safe to return to the client as JSON / Сериализованные данные активной сессии, безопасные для возврата клиенту в JSON */
export interface CmsAuthSessionData {
  /** Serialized public user entity with assigned roles and permissions / Сериализованный публичный профиль пользователя с ролями и правами */
  user: CmsUserJson
  /** Public session record without `tokenHash` / Публичная запись сессии без `tokenHash` */
  session: CmsSessionPublic
}

/** Result returned by `CmsAuth.login()` / Результат, возвращаемый методом `CmsAuth.login()` */
export interface CmsAuthLoginResult {
  /** Authenticated user entity wrapper / Экземпляр сущности аутентифицированного пользователя */
  user: CmsUserItem
  /** Created server-side session entity wrapper / Экземпляр созданной серверной сессии */
  session: CmsSessionItem
  /** Safe public JSON payload for the HTTP response body / Безопасные публичные данные для тела JSON-ответа */
  data: CmsAuthSessionData
}

/** Result returned by `CmsAuth.resolve()` and `CmsAuth.authenticate()` / Результат, возвращаемый методами `CmsAuth.resolve()` и `CmsAuth.authenticate()` */
export interface CmsAuthAuthenticateResult {
  /** Authenticated user entity wrapper / Экземпляр сущности аутентифицированного пользователя */
  user: CmsUserItem
  /** Active server-side session entity wrapper / Экземпляр активной серверной сессии */
  session: CmsSessionItem
  /** Safe public JSON payload for the HTTP response body / Безопасные публичные данные для тела JSON-ответа */
  data: CmsAuthSessionData
}

/** Result returned by `CmsAuth.logout()` / Результат, возвращаемый методом `CmsAuth.logout()` */
export interface CmsAuthLogoutResult {
  /** Whether an active session record was found and revoked / Была ли найдена и отозвана активная запись сессии */
  revoked: boolean
}

/** Result returned by `CmsAuth.logoutAll()` / Результат, возвращаемый методом `CmsAuth.logoutAll()` */
export interface CmsAuthLogoutAllResult {
  /** Number of active sessions revoked / Количество отозванных активных сессий */
  revokedCount: number
}
