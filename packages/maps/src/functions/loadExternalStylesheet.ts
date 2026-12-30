import {
  ErrorCenter,
  ErrorCenterError,
  ErrorCenterThrowInstance,
  isDomRuntime,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { isSafeMapUrl } from './isSafeMapUrl'
import type { MapScriptLoadOptions } from '../types/mapsTypes'

/** Default stylesheet loading timeout in milliseconds / Таймаут загрузки стилей по умолчанию */
const DEFAULT_STYLESHEET_TIMEOUT_MS = 15_000

/** Cache of in-flight and completed browser stylesheet loads / Кеш загрузок таблиц стилей */
const loadedStylesheets = /* #__PURE__ */ new Map<string, Promise<void>>()

/** Strips query string and hash so API keys never leak into error logs / Удаляет query и hash из URL для безопасного логирования */
function sanitizeUrlForLog(url: string): string {
  return url.split(/[?#]/, 1)[0]
}

/**
 * Loads an external CSS stylesheet once in the browser with URL validation and timeout support.
 * Safe no-op during SSR so styling never crashes server rendering.
 *
 * Однократно загружает внешнюю таблицу стилей CSS в браузере с проверкой URL и поддержкой таймаута.
 * Безопасно ничего не делает на сервере (SSR).
 * @param url stylesheet URL / URL таблицы стилей
 * @param options loading options / параметры загрузки
 * @param errorCenter error reporting instance / экземпляр центра ошибок
 * @returns resolves once loaded / завершается после загрузки
 */
export async function loadExternalStylesheet(
  url: string,
  options: MapScriptLoadOptions = {},
  errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
): Promise<void> {
  if (!isDomRuntime()) {
    return
  }

  if (!isSafeMapUrl(url, false)) {
    new ErrorCenterThrowInstance(errorCenter).on({
      group: 'maps',
      code: 'invalidStylesheetUrl',
      message: 'Refused to load map stylesheet from an unsafe URL'
    })
  }

  const existing = loadedStylesheets.get(url)

  if (existing) {
    return existing
  }

  const safeLogUrl = sanitizeUrlForLog(url)
  const rawTimeout = options.timeout ?? DEFAULT_STYLESHEET_TIMEOUT_MS
  const timeout = Number.isFinite(rawTimeout) ? rawTimeout : DEFAULT_STYLESHEET_TIMEOUT_MS

  const promise = new Promise<void>((resolve, reject) => {
    const existingTag = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
      .find((tag) => {
        const linkElement = tag as HTMLLinkElement
        return linkElement.href === url || linkElement.getAttribute('href') === url
      })

    if (existingTag) {
      resolve()
      return
    }

    const mountTarget = document.head ?? document.documentElement

    if (!mountTarget) {
      const cause = errorCenter.assign({
        group: 'maps',
        code: 'stylesheetLoadFailed',
        message: `Document has no mount element for map stylesheet: ${safeLogUrl}`
      })
      errorCenter.on(cause)
      reject(new ErrorCenterError(cause))
      return
    }

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = url

    if (options.nonce) {
      link.nonce = options.nonce
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined

    const cleanup = (): void => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId)
        timeoutId = undefined
      }

      link.removeEventListener('load', handleLoad)
      link.removeEventListener('error', handleError)
    }

    const handleLoad = (): void => {
      cleanup()
      resolve()
    }

    const handleError = (event: Event): void => {
      cleanup()
      link.remove()
      const cause = errorCenter.assign({
        group: 'maps',
        code: 'stylesheetLoadFailed',
        message: `Failed to load map stylesheet: ${safeLogUrl}`,
        details: event
      })
      errorCenter.on(cause)
      reject(new ErrorCenterError(cause))
    }

    if (timeout > 0) {
      timeoutId = setTimeout(() => {
        cleanup()
        link.remove()
        const cause = errorCenter.assign({
          group: 'maps',
          code: 'stylesheetTimeout',
          message: `Timed out loading map stylesheet: ${safeLogUrl}`
        })
        errorCenter.on(cause)
        reject(new ErrorCenterError(cause))
      }, timeout)
    }

    link.addEventListener('load', handleLoad)
    link.addEventListener('error', handleError)
    mountTarget.appendChild(link)
  })

  const tracked = promise.catch((error: unknown) => {
    if (loadedStylesheets.get(url) === tracked) {
      loadedStylesheets.delete(url)
    }

    throw error
  })

  loadedStylesheets.set(url, tracked)
  return tracked
}

/**
 * Clears the internal stylesheet load cache. Useful in tests.
 *
 * Очищает внутренний кеш загруженных стилей. Полезно в тестах.
 */
export function resetExternalStylesheetCache(): void {
  loadedStylesheets.clear()
}
