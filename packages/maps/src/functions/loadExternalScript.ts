import {
  ErrorCenter,
  ErrorCenterThrowInstance,
  isDomRuntime,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import type { MapScriptLoadOptions } from '../types/mapsTypes'

/** Default script loading timeout in milliseconds / Таймаут загрузки скрипта по умолчанию */
const DEFAULT_SCRIPT_TIMEOUT_MS = 15_000

/** Cache of in-flight and completed browser script loads / Кеш выполняемых и завершённых загрузок скриптов */
const loadedScripts = /* #__PURE__ */ new Map<string, Promise<void>>()

/**
 * Loads an external JavaScript file once in the browser with timeout and nonce support.
 * Failed loads are removed from the cache so callers can retry.
 *
 * Однократно загружает внешний JS-файл в браузере с поддержкой таймаута и nonce.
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

  const existing = loadedScripts.get(url)

  if (existing) {
    return existing
  }

  const timeout = options.timeout ?? DEFAULT_SCRIPT_TIMEOUT_MS
  const promise = new Promise<void>((resolve, reject) => {
    const existingTag = Array.from(document.querySelectorAll('script'))
      .find(tag => tag.src === url && tag.dataset.dxtMapsLoaded === 'true')

    if (existingTag) {
      resolve()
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
      loadedScripts.delete(url)
      errorCenter.on({
        group: 'maps',
        code: 'scriptLoadFailed',
        message: `Failed to load map script: ${url}`,
        details: event
      })
      reject(event)
    }

    if (timeout > 0) {
      timeoutId = setTimeout(() => {
        cleanup()
        script.remove()
        loadedScripts.delete(url)
        const timeoutError = new Error(`Timed out loading map script: ${url}`)
        errorCenter.on({
          group: 'maps',
          code: 'scriptTimeout',
          message: timeoutError.message,
          details: timeoutError
        })
        reject(timeoutError)
      }, timeout)
    }

    script.addEventListener('load', handleLoad)
    script.addEventListener('error', handleError)
    document.head.appendChild(script)
  })

  loadedScripts.set(url, promise)
  return promise
}

/**
 * Clears the internal script load cache. Useful in tests.
 *
 * Очищает внутренний кеш загруженных скриптов. Полезно в тестах.
 */
export function resetExternalScriptCache(): void {
  loadedScripts.clear()
}
