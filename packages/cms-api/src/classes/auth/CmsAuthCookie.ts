import {
  type CookieOptions,
  CookieStorage,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional-basic'

/** Default HTTP session cookie name / Имя HTTP-cookie сессии по умолчанию */
export const CMS_AUTH_DEFAULT_COOKIE_NAME = 'cms_session'

/** Milliseconds in one second for Max-Age calculation / Количество миллисекунд в одной секунде для расчёта Max-Age */
const MS_IN_SECOND = 1000

/**
 * Framework-agnostic HTTP session cookie transport built on top of `CookieStorage`.
 * Applies secure cookie defaults (`httpOnly: true`, `secure: true`, `sameSite: 'lax'`, `path: '/'`)
 * and encapsulates reading, writing, and clearing opaque CMS session tokens.
 *
 * Независимый от фреймворка транспорт HTTP-cookie сессии поверх `CookieStorage`.
 * Применяет безопасные значения по умолчанию (`httpOnly: true`, `secure: true`, `sameSite: 'lax'`, `path: '/'`)
 * и инкапсулирует чтение, запись и очистку непрозрачных токенов сессии CMS.
 */
export class CmsAuthCookie {
  /** Resolved session cookie name / Итоговое имя cookie сессии */
  protected readonly name: string

  /** Resolved base cookie attributes for `CookieStorage` / Итоговые базовые атрибуты cookie для `CookieStorage` */
  protected readonly options: Omit<CookieOptions, 'age'>

  /**
   * Initializes a session cookie transport with an optional cookie name and base attributes.
   *
   * Инициализирует транспорт cookie сессии с необязательными именем cookie и базовыми атрибутами.
   * @param cookieName Optional session cookie name (defaults to `'cms_session'`) / Необязательное имя cookie сессии (по умолчанию `'cms_session'`)
   * @param cookieOptions Optional base `CookieStorage` attributes / Необязательные базовые атрибуты `CookieStorage`
   */
  constructor(
    cookieName?: string | null,
    cookieOptions?: Omit<CookieOptions, 'age'> | null
  ) {
    this.name = CmsAuthCookie.normalizeToken(cookieName) ?? CMS_AUTH_DEFAULT_COOKIE_NAME
    this.options = CmsAuthCookie.normalizeOptions(cookieOptions)
  }

  /**
   * Returns the configured session cookie name.
   *
   * Возвращает настроенное имя cookie сессии.
   * @returns Session cookie name / Имя cookie сессии
   */
  getName(): string {
    return this.name
  }

  /**
   * Builds normalized `CookieOptions` for `CookieStorage` with secure defaults (`httpOnly: true`, `secure: true`, `sameSite: 'lax'`, `path: '/'`).
   *
   * Формирует нормализованные `CookieOptions` для `CookieStorage` с безопасными значениями по умолчанию (`httpOnly: true`, `secure: true`, `sameSite: 'lax'`, `path: '/'`).
   * @param ageSeconds Optional `Max-Age` duration in seconds / Необязательное время жизни `Max-Age` в секундах
   * @returns Normalized `CookieOptions` / Нормализованные `CookieOptions`
   */
  getOptions(ageSeconds?: number): CookieOptions {
    return {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      ...this.options,
      ...(ageSeconds !== undefined && Number.isFinite(ageSeconds) ? { age: ageSeconds } : {})
    }
  }

  /**
   * Reads the opaque session token from an explicit override or from `CookieStorage`.
   *
   * Получает непрозрачный токен сессии из явного параметра или из `CookieStorage`.
   * @param explicitToken Optional explicit opaque token / Необязательный явный токен
   * @returns Trimmed non-empty token string or undefined / Непустой токен или undefined
   */
  getToken(explicitToken?: unknown): string | undefined {
    return CmsAuthCookie.normalizeToken(explicitToken)
      ?? CmsAuthCookie.normalizeToken(CookieStorage.get<unknown>(this.name))
  }

  /**
   * Writes the active session token cookie through `CookieStorage.set()`.
   *
   * Записывает cookie с токеном активной сессии через `CookieStorage.set()`.
   * @param rawToken Raw opaque session token / Сырой непрозрачный токен сессии
   * @param expiresAt Session expiration timestamp / Дата истечения срока действия сессии
   * @param now Reference current timestamp / Текущая опорная дата
   */
  set(
    rawToken: string,
    expiresAt: Date,
    now: Date = new Date()
  ): void {
    const diffSeconds = Math.floor((expiresAt.getTime() - now.getTime()) / MS_IN_SECOND)
    const maxAgeSeconds = Number.isFinite(diffSeconds)
      ? Math.max(0, diffSeconds)
      : 0

    CookieStorage.set(
      this.name,
      rawToken,
      this.getOptions(maxAgeSeconds)
    )
  }

  /**
   * Clears the configured session cookie through `CookieStorage.remove()`.
   *
   * Очищает настроенную cookie сессии через `CookieStorage.remove()`.
   */
  clear(): void {
    CookieStorage.remove(this.name, this.getOptions())
  }

  /**
   * Filters undefined attributes from base cookie options so secure defaults are never overwritten with `undefined`.
   *
   * Исключает неопределённые (`undefined`) свойства из базовых параметров cookie, чтобы не перезаписывать безопасные значения по умолчанию.
   * @param cookieOptions Optional base `CookieStorage` attributes / Необязательные базовые атрибуты `CookieStorage`
   * @returns Sanitized copy of base cookie options / Очищенная копия базовых параметров cookie
   */
  protected static normalizeOptions(
    cookieOptions?: Omit<CookieOptions, 'age'> | null
  ): Omit<CookieOptions, 'age'> {
    if (!isObjectNotArray(cookieOptions)) {
      return {}
    }

    const normalized: Record<string, unknown> = {}

    for (const [key, value] of Object.entries(cookieOptions)) {
      if (
        value !== undefined
        && key !== 'age'
        && key !== '__proto__'
        && key !== 'constructor'
        && key !== 'prototype'
      ) {
        normalized[key] = value
      }
    }

    return normalized as Omit<CookieOptions, 'age'>
  }

  /**
   * Extracts a trimmed non-empty string token or returns `undefined` for non-string or blank values.
   *
   * Возвращает очищенную от пробелов непустую строку или `undefined` для нестроковых и пустых значений.
   * @param value Candidate token or cookie name value / Кандидат в значение токена или имени cookie
   * @returns Trimmed non-empty string or undefined / Непустая строка или undefined
   */
  protected static normalizeToken(value: unknown): string | undefined {
    if (!isString(value)) {
      return undefined
    }

    const trimmed = value.trim()

    return trimmed.length > 0 ? trimmed : undefined
  }
}
