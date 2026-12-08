import {
  createError,
  type HTTPEvent,
  isHTTPEvent
} from 'nitro/h3'
import {
  ErrorCenter,
  isString
} from '@dxtmisha/functional-basic'
import type {
  CmsNitroCsrfOptions,
  CmsNitroCsrfPathRule
} from '../types/cmsNitroTypes'

/** ErrorCenter group name for CMS Nitro HTTP security events / Имя группы ErrorCenter для событий безопасности HTTP в CMS Nitro */
export const CMS_NITRO_ERROR_GROUP = 'cms-nitro'

/** HTTP methods considered safe and exempt from CSRF verification / Безопасные HTTP-методы, не требующие проверки CSRF */
const SAFE_HTTP_METHODS = /* #__PURE__ */ new Set(['GET', 'HEAD', 'OPTIONS'])

/** Allowed URL schemes for request origins / Разрешённые схемы URL для origin запроса */
const ALLOWED_PROTOCOLS = /* #__PURE__ */ new Set(['http:', 'https:'])

/** Default HTTP 403 message returned when CSRF validation fails / Сообщение ошибки HTTP 403 по умолчанию при неудачной проверке CSRF */
const DEFAULT_CSRF_ERROR_MESSAGE = 'Invalid request origin.'

/** Default URL path prefixes protected by CSRF verification / Префиксы URL по умолчанию, защищаемые проверкой CSRF */
const DEFAULT_CSRF_INCLUDE_PATHS: readonly CmsNitroCsrfPathRule[] = ['/api']

/**
 * Nitro / H3 CSRF protection guard validating HTTP `Origin`, `Referer`, and `Sec-Fetch-Site` headers
 * on state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`).
 *
 * Класс CSRF-защиты для Nitro / H3, проверяющий HTTP-заголовки `Origin`, `Referer` и `Sec-Fetch-Site`
 * для изменяющих запросов (`POST`, `PUT`, `PATCH`, `DELETE`).
 */
export class CmsNitroCsrf {
  /**
   * Checks whether an HTTP method is safe (read-only) and exempt from CSRF verification.
   *
   * Проверяет, является ли HTTP-метод безопасным (только чтение) и освобождённым от проверки CSRF.
   * @param method HTTP request method / HTTP-метод запроса
   * @returns True for `GET`, `HEAD`, or `OPTIONS` / True для `GET`, `HEAD` или `OPTIONS`
   */
  static isSafeMethod(method?: string): boolean {
    if (!isString(method) || method.trim().length === 0) {
      return false
    }

    return SAFE_HTTP_METHODS.has(method.trim().toUpperCase())
  }

  /**
   * Evaluates whether an incoming Nitro `HTTPEvent` or Fetch `Request` passes CSRF verification.
   *
   * Проверяет, проходит ли входящее событие Nitro `HTTPEvent` или объект `Request` валидацию CSRF.
   * @param input Incoming Nitro/H3 event or Web `Request` / Входящее событие Nitro/H3 или объект `Request`
   * @param options Optional CSRF validation rules / Необязательные правила проверки CSRF
   * @returns True if the request is safe, excluded by path, or comes from a trusted origin / True, если запрос безопасный, исключён по пути или пришёл с доверенного origin
   */
  static isValid(
    input: HTTPEvent | Request,
    options: CmsNitroCsrfOptions = {}
  ): boolean {
    const request = this.resolveRequest(input)

    if (this.isSafeMethod(request.method)) {
      return true
    }

    const pathname = this.resolvePathname(request)
    if (!this.shouldCheckPath(pathname, options)) {
      return true
    }

    const requestOrigin = this.resolveRequestOrigin(request)
    if (!requestOrigin) {
      return false
    }

    const normalizedAllowedOrigins = this.normalizeAllowedOrigins(options.allowedOrigins)
    if (normalizedAllowedOrigins.size > 0) {
      return normalizedAllowedOrigins.has(requestOrigin.origin)
    }

    if (options.checkSecFetchSite !== false) {
      const secFetchSite = request.headers.get('sec-fetch-site')?.trim().toLowerCase()
      if (secFetchSite === 'cross-site') {
        return false
      }
    }

    if (options.allowSameHost === false) {
      return false
    }

    const expectedHost = this.resolveExpectedHost(request)
    if (!expectedHost) {
      return false
    }

    return requestOrigin.host.toLowerCase() === expectedHost
  }

  /**
   * Enforces CSRF validation on an incoming Nitro `HTTPEvent` or `Request`.
   * Reports mismatches to `ErrorCenter` and throws an HTTP 403 `HTTPError` compatible with `CmsApiErrorResponse`.
   *
   * Выполняет строгую проверку CSRF для входящего события Nitro `HTTPEvent` или `Request`.
   * Регистрирует нарушение в `ErrorCenter` и выбрасывает HTTP 403 `HTTPError`, совместимую с `CmsApiErrorResponse`.
   * @param input Incoming Nitro/H3 event or Web `Request` / Входящее событие Nitro/H3 или объект `Request`
   * @param options Optional CSRF validation rules / Необязательные правила проверки CSRF
   */
  static verify(
    input: HTTPEvent | Request,
    options: CmsNitroCsrfOptions = {}
  ): void {
    if (this.isValid(input, options)) {
      return
    }

    const request = this.resolveRequest(input)
    const message = options.message ?? DEFAULT_CSRF_ERROR_MESSAGE

    ErrorCenter.on({
      group: CMS_NITRO_ERROR_GROUP,
      code: 'csrfMismatch',
      message,
      details: {
        method: request.method,
        url: request.url,
        origin: request.headers.get('origin') ?? undefined
      }
    })

    throw createError({
      status: 403,
      statusText: 'Forbidden',
      message,
      data: {
        status: 'error',
        code: 'csrfMismatch',
        message
      }
    })
  }

  /**
   * Checks whether a pathname matches any rule in a path list (`string` prefix or `RegExp`).
   *
   * Проверяет, соответствует ли путь хотя бы одному правилу в списке (строковому префиксу или `RegExp`).
   * @param pathname Request URL pathname / Путь URL запроса
   * @param rules Path matcher rules / Список правил сопоставления пути
   * @returns True if any rule matches / True, если совпало хотя бы одно правило
   */
  protected static matchesPathRules(
    pathname: string,
    rules?: readonly CmsNitroCsrfPathRule[]
  ): boolean {
    if (!rules || rules.length === 0) {
      return false
    }

    for (const rule of rules) {
      if (isString(rule)) {
        const normalizedRule = rule.replace(/\/+$/, '')
        if (pathname === normalizedRule || pathname.startsWith(`${normalizedRule}/`)) {
          return true
        }
      } else if (rule instanceof RegExp) {
        if (rule.global || rule.sticky) {
          rule.lastIndex = 0
        }

        if (rule.test(pathname)) {
          return true
        }
      }
    }

    return false
  }

  /**
   * Normalizes allowed origin strings into canonical `scheme://host[:port]` entries.
   *
   * Нормализует список разрешённых origin в канонические значения вида `scheme://host[:port]`.
   * @param allowedOrigins Raw list of allowed origins / Исходный список разрешённых origin
   * @returns Set of canonical allowed origins / Набор канонических разрешённых origin
   */
  protected static normalizeAllowedOrigins(
    allowedOrigins?: readonly string[]
  ): Set<string> {
    const result = new Set<string>()

    if (!allowedOrigins) {
      return result
    }

    for (const candidate of allowedOrigins) {
      const parsed = this.parseOriginUrl(candidate)
      if (parsed) {
        result.add(parsed.origin)
      }
    }

    return result
  }

  /**
   * Parses an origin or URL string and verifies that it uses `http:` or `https:` with a valid non-null origin.
   *
   * Разбирает строку origin или URL и проверяет схему `http:`/`https:` и непустой origin.
   * @param value Raw `Origin` or `Referer` value / Сырое значение `Origin` или `Referer`
   * @returns Parsed `URL` instance or undefined / Разобранный `URL` или undefined
   */
  protected static parseOriginUrl(value?: string | null): URL | undefined {
    if (!isString(value)) {
      return undefined
    }

    const trimmed = value.trim()
    if (trimmed.length === 0 || trimmed.toLowerCase() === 'null') {
      return undefined
    }

    try {
      const parsed = new URL(trimmed)
      if (
        !ALLOWED_PROTOCOLS.has(parsed.protocol)
        || parsed.origin === 'null'
        || parsed.host.length === 0
      ) {
        return undefined
      }

      return parsed
    } catch {
      return undefined
    }
  }

  /**
   * Resolves the normalized expected host from `X-Forwarded-Host`, `Host`, or the request URL.
   *
   * Определяет нормализованный ожидаемый хост из заголовков `X-Forwarded-Host`, `Host` или URL запроса.
   * @param request Incoming Fetch `Request` / Входящий `Request`
   * @returns Lowercase host string (`hostname[:port]`) or undefined / Строка хоста в нижнем регистре или undefined
   */
  protected static resolveExpectedHost(request: Request): string | undefined {
    const rawHost = request.headers.get('x-forwarded-host')
      ?? request.headers.get('host')

    if (isString(rawHost)) {
      const firstHost = rawHost.split(',')[0]?.trim().toLowerCase()
      if (firstHost && firstHost.length > 0) {
        return firstHost
      }
    }

    try {
      const parsedUrl = new URL(request.url)
      return parsedUrl.host.length > 0 ? parsedUrl.host.toLowerCase() : undefined
    } catch {
      return undefined
    }
  }

  /**
   * Extracts the URL pathname from the incoming request safely.
   *
   * Безопасно извлекает путь URL из входящего запроса.
   * @param request Incoming Fetch `Request` / Входящий `Request`
   * @returns Request pathname / Путь URL запроса
   */
  protected static resolvePathname(request: Request): string {
    try {
      return new URL(request.url).pathname
    } catch {
      return request.url
    }
  }

  /**
   * Unwraps the Web `Request` object from either a Nitro `HTTPEvent` or direct `Request`.
   *
   * Извлекает Web `Request` из события Nitro `HTTPEvent` или возвращает переданный `Request`.
   * @param input Incoming Nitro `HTTPEvent` or `Request` / Входящее событие Nitro `HTTPEvent` или `Request`
   * @returns Standard `Request` instance / Экземпляр `Request`
   */
  protected static resolveRequest(input: HTTPEvent | Request): Request {
    return isHTTPEvent(input) ? input.req : input
  }

  /**
   * Extracts the request origin URL from `Origin` (preferred) or falls back to `Referer`.
   *
   * Извлекает origin запроса из заголовка `Origin` (приоритетно) или из заголовка `Referer`.
   * @param request Incoming Fetch `Request` / Входящий `Request`
   * @returns Parsed request origin URL or undefined / Разобранный URL источника запроса или undefined
   */
  protected static resolveRequestOrigin(request: Request): URL | undefined {
    const rawOrigin = request.headers.get('origin')
    if (isString(rawOrigin) && rawOrigin.trim().length > 0) {
      return this.parseOriginUrl(rawOrigin)
    }

    return this.parseOriginUrl(request.headers.get('referer'))
  }

  /**
   * Determines whether CSRF verification should run for the given request pathname according to `includePaths` (defaults to `['/api']`) and `excludePaths`.
   *
   * Определяет, требуется ли проверка CSRF для данного пути согласно `includePaths` (по умолчанию `['/api']`) и `excludePaths`.
   * @param pathname Request URL pathname / Путь URL запроса
   * @param options CSRF configuration options / Параметры конфигурации CSRF
   * @returns True if CSRF validation applies to this pathname / True, если проверка CSRF применяется к этому пути
   */
  protected static shouldCheckPath(
    pathname: string,
    options: CmsNitroCsrfOptions
  ): boolean {
    if (this.matchesPathRules(pathname, options.excludePaths)) {
      return false
    }

    const includePaths = options.includePaths ?? DEFAULT_CSRF_INCLUDE_PATHS
    if (includePaths.length > 0) {
      return this.matchesPathRules(pathname, includePaths)
    }

    return true
  }
}
