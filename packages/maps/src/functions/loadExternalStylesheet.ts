import {
  ErrorCenter,
  isDomRuntime,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import type { MapScriptLoadOptions } from '../types/mapsTypes'

/** Default stylesheet loading timeout in milliseconds / Таймаут загрузки стилей по умолчанию */
const DEFAULT_STYLESHEET_TIMEOUT_MS = 15_000

/** Cache of in-flight and completed browser stylesheet loads / Кеш загрузок таблиц стилей */
const loadedStylesheets = /* #__PURE__ */ new Map<string, Promise<void>>()

/**
 * Loads an external CSS stylesheet once in the browser.
 * Safe no-op during SSR so styling never crashes server rendering.
 *
 * Однократно загружает внешнюю таблицу стилей CSS в браузере.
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

  const existing = loadedStylesheets.get(url)

  if (existing) {
    return existing
  }

  const timeout = options.timeout ?? DEFAULT_STYLESHEET_TIMEOUT_MS
  const promise = new Promise<void>((resolve, reject) => {
    const existingTag = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
      .find(tag => (tag as HTMLLinkElement).href === url)

    if (existingTag) {
      resolve()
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
      loadedStylesheets.delete(url)
      errorCenter.on({
        group: 'maps',
        code: 'stylesheetLoadFailed',
        message: `Failed to load map stylesheet: ${url}`,
        details: event
      })
      reject(event)
    }

    if (timeout > 0) {
      timeoutId = setTimeout(() => {
        cleanup()
        link.remove()
        loadedStylesheets.delete(url)
        const timeoutError = new Error(`Timed out loading map stylesheet: ${url}`)
        errorCenter.on({
          group: 'maps',
          code: 'stylesheetTimeout',
          message: timeoutError.message,
          details: timeoutError
        })
        reject(timeoutError)
      }, timeout)
    }

    link.addEventListener('load', handleLoad)
    link.addEventListener('error', handleError)
    document.head.appendChild(link)
  })

  loadedStylesheets.set(url, promise)
  return promise
}

/**
 * Clears the internal stylesheet load cache. Useful in tests.
 *
 * Очищает внутренний кеш загруженных стилей. Полезно в тестах.
 */
export function resetExternalStylesheetCache(): void {
  loadedStylesheets.clear()
}
