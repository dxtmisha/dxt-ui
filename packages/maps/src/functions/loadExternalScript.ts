import {
  ErrorCenter,
  ErrorCenterError,
  ErrorCenterThrowInstance,
  isDomRuntime,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { isSafeMapUrl } from './isSafeMapUrl'
import type { MapScriptLoadOptions } from '../types/mapsTypes'

/** Default script loading timeout in milliseconds / Таймаут загрузки скрипта по умолчанию */
const DEFAULT_SCRIPT_TIMEOUT_MS = 15_000

/** Cache of in-flight and completed browser script loads / Кеш выполняемых и завершённых загрузок скриптов */
const loadedScripts = /* #__PURE__ */ new Map<string, Promise<void>>()

/** Strips query string and hash so API keys never leak into error logs / Удаляет query и hash из URL для безопасного логирования */
function sanitizeUrlForLog(url: string): string {
  return url.split(/[?#]/, 1)[0]
}

/**
 * Loads an external JavaScript file once in the browser with URL validation, timeout and nonce support.
 * Failed loads are removed from the cache so callers can retry.
 *
 * Однократно загружает внешний JS-файл в браузере с проверкой URL, поддержкой таймаута и nonce.
 * Неудачные загрузки удаляются из кеша для возможности повтора.
 * @param url script URL / URL скрипта
 * @param options loading options / параметры загрузки
 * @param errorCenter error reporting instance / экземпляр центра ошибок
 * @returns resolves once the script is loaded / завершается после загрузки скрипта
 */
export async function loadExternalScript(
  url: string,
  options: MapScriptLoadOptions = {},
  errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
): Promise<void> {
  const thrower = new ErrorCenterThrowInstance(errorCenter)

  if (!isDomRuntime()) {
    thrower.on({
      group: 'maps',
      code: 'browserRequired',
      message: 'External map scripts can only be loaded in a browser'
    })
  }

  if (!isSafeMapUrl(url, false)) {
    thrower.on({
      group: 'maps',
      code: 'invalidScriptUrl',
      message: 'Refused to load map script from an unsafe URL'
    })
  }

  const existing = loadedScripts.get(url)

  if (existing) {
    return existing
  }

  const safeLogUrl = sanitizeUrlForLog(url)
  const rawTimeout = options.timeout ?? DEFAULT_SCRIPT_TIMEOUT_MS
  const timeout = Number.isFinite(rawTimeout) ? rawTimeout : DEFAULT_SCRIPT_TIMEOUT_MS

  const promise = new Promise<void>((resolve, reject) => {
    const existingTag = Array.from(document.querySelectorAll('script'))
      .find(tag => (tag.src === url || tag.getAttribute('src') === url) && tag.dataset.dxtMapsLoaded === 'true')

    if (existingTag) {
      resolve()
      return
    }

    const mountTarget = document.head ?? document.documentElement

    if (!mountTarget) {
      const cause = errorCenter.assign({
        group: 'maps',
        code: 'scriptLoadFailed',
        message: `Document has no mount element for map script: ${safeLogUrl}`
      })
      errorCenter.on(cause)
      reject(new ErrorCenterError(cause))
      return
    }

    const script = document.createElement('script')
    script.src = url
    script.async = options.async ?? true
    script.defer = true

    if (options.nonce) {
      script.nonce = options.nonce
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined

    const cleanup = (): void => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId)
        timeoutId = undefined
      }

      script.removeEventListener('load', handleLoad)
      script.removeEventListener('error', handleError)
    }

    const handleLoad = (): void => {
      cleanup()
      script.dataset.dxtMapsLoaded = 'true'
      resolve()
    }

    const handleError = (event: Event): void => {
      cleanup()
      script.remove()
      const cause = errorCenter.assign({
        group: 'maps',
        code: 'scriptLoadFailed',
        message: `Failed to load map script: ${safeLogUrl}`,
        details: event
      })
      errorCenter.on(cause)
      reject(new ErrorCenterError(cause))
    }

    if (timeout > 0) {
      timeoutId = setTimeout(() => {
        cleanup()
        script.remove()
        const cause = errorCenter.assign({
          group: 'maps',
          code: 'scriptTimeout',
          message: `Timed out loading map script: ${safeLogUrl}`
        })
        errorCenter.on(cause)
        reject(new ErrorCenterError(cause))
      }, timeout)
    }

    script.addEventListener('load', handleLoad)
    script.addEventListener('error', handleError)
    mountTarget.appendChild(script)
  })

  const tracked = promise.catch((error: unknown) => {
    if (loadedScripts.get(url) === tracked) {
      loadedScripts.delete(url)
    }

    throw error
  })

  loadedScripts.set(url, tracked)
  return tracked
}

/**
 * Clears the internal script load cache. Useful in tests.
 *
 * Очищает внутренний кеш загруженных скриптов. Полезно в тестах.
 */
export function resetExternalScriptCache(): void {
  loadedScripts.clear()
}
