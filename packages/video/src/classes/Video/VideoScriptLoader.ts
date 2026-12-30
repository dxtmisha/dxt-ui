import { ErrorCenterError, ErrorCenterThrow, isDomRuntime } from '@dxtmisha/functional-basic'

/** Default timeout for loading external SDK scripts in milliseconds / Таймаут загрузки внешнего скрипта в мс */
const DEFAULT_SCRIPT_TIMEOUT_MS = 15000

/** Options controlling external script loading / Опции загрузки внешнего скрипта */
export interface VideoScriptLoadOptions {
  /** Predicate checking whether the global SDK API is already available / Проверка готовности глобального API */
  checkReady?: () => boolean
  /** Timeout in milliseconds before rejecting / Таймаут в миллисекундах */
  timeoutMs?: number
}

/**
 * Deduplicating browser-only loader for third-party video player SDK scripts.
 * Safely rejects via `ErrorCenterThrow` in SSR / non-DOM environments.
 *
 * Дедуплицирующий браузерный загрузчик внешних SDK-скриптов видеоплееров.
 * Безопасно отклоняет промис через `ErrorCenterThrow` в SSR / среде без DOM.
 */
export class VideoScriptLoader {
  /** In-flight and completed script loading promises / Кэш промисов загрузки скриптов */
  protected static readonly promises = /* #__PURE__ */ new Map<string, Promise<void>>()

  /** URLs of scripts that finished loading successfully / URL успешно загруженных скриптов */
  protected static readonly loadedUrls = /* #__PURE__ */ new Set<string>()

  /**
   * Checks whether the script URL has finished loading successfully.
   *
   * Проверяет, успешно ли загружен скрипт по указанному URL.
   * @param scriptUrl external script URL / URL внешнего скрипта
   * @returns true if loaded / true, если скрипт загружен
   */
  static isLoaded(scriptUrl: string): boolean {
    return this.loadedUrls.has(scriptUrl)
  }

  /**
   * Clears cached script loading promises and loaded URLs (useful for tests or retries).
   *
   * Очищает кэш промисов и загруженных URL (полезно для тестов или повторной попытки).
   */
  static reset(): void {
    this.promises.clear()
    this.loadedUrls.clear()
  }

  /**
   * Loads an external script once and returns a shared promise for concurrent callers.
   * Evicts the cache entry if loading fails or times out so subsequent calls can retry.
   *
   * Однократно загружает внешний скрипт и разделяет промис между параллельными вызовами.
   * Удаляет запись из кэша при ошибке или таймауте для возможности повторной попытки.
   * @param scriptUrl external script URL / URL внешнего скрипта
   * @param options loader options / опции загрузчика
   * @returns promise resolved when the script is ready / промис готовности скрипта
   */
  static load(scriptUrl: string, options: VideoScriptLoadOptions = {}): Promise<void> {
    if (!isDomRuntime()) {
      return Promise.resolve().then(() => {
        ErrorCenterThrow.on({
          group: 'video',
          code: 'scriptDomUnavailable',
          message: `Cannot load script "${scriptUrl}" outside a browser DOM runtime.`
        })
      })
    }

    if (options.checkReady?.()) {
      return Promise.resolve()
    }

    const cachedPromise = this.promises.get(scriptUrl)

    if (cachedPromise) {
      return cachedPromise
    }

    const timeoutMs = options.timeoutMs ?? DEFAULT_SCRIPT_TIMEOUT_MS
    const promise = new Promise<void>((resolve, reject) => {
      let settled = false
      let timerId: ReturnType<typeof setTimeout> | undefined
      let targetScript: HTMLScriptElement | undefined
      let createdByLoader = false

      const handleLoad = (): void => {
        if (targetScript) {
          targetScript.dataset.videoSdkLoaded = 'true'
          delete targetScript.dataset.videoSdkError
        }

        this.loadedUrls.add(scriptUrl)
        finish(() => resolve())
      }

      const handleError = (event: Event): void => {
        if (targetScript) {
          targetScript.dataset.videoSdkError = 'true'
        }

        fail(`Failed to load video SDK script: ${scriptUrl}`, event)
      }

      const finish = (callback: () => void): void => {
        if (settled) {
          return
        }

        settled = true

        if (timerId !== undefined) {
          clearTimeout(timerId)
          timerId = undefined
        }

        if (targetScript) {
          targetScript.removeEventListener('load', handleLoad)
          targetScript.removeEventListener('error', handleError)
        }

        callback()
      }

      const fail = (message: string, details?: unknown): void => {
        finish(() => {
          this.promises.delete(scriptUrl)
          this.loadedUrls.delete(scriptUrl)

          if (createdByLoader) {
            targetScript?.remove()
          }

          reject(new ErrorCenterError({
            group: 'video',
            code: 'scriptLoadFailed',
            message,
            details
          }, details !== undefined ? { cause: details } : undefined))
        })
      }

      const existingScript = Array.from(document.getElementsByTagName('script'))
        .find(script => script.src === scriptUrl || script.getAttribute('src') === scriptUrl)

      if (existingScript) {
        if (existingScript.dataset.videoSdkLoaded === 'true') {
          this.loadedUrls.add(scriptUrl)
          resolve()
          return
        }

        if (existingScript.dataset.videoSdkError === 'true') {
          existingScript.remove()
        } else {
          targetScript = existingScript
          if (timeoutMs > 0) {
            timerId = setTimeout(() => {
              fail(`Timed out loading video SDK script: ${scriptUrl}`)
            }, timeoutMs)
          }
          existingScript.addEventListener('load', handleLoad, { once: true })
          existingScript.addEventListener('error', handleError, { once: true })
          return
        }
      }

      const scriptElement = document.createElement('script')
      targetScript = scriptElement
      createdByLoader = true
      scriptElement.src = scriptUrl
      scriptElement.async = true

      if (timeoutMs > 0) {
        timerId = setTimeout(() => {
          fail(`Timed out loading video SDK script: ${scriptUrl}`)
        }, timeoutMs)
      }

      scriptElement.addEventListener('load', handleLoad, { once: true })
      scriptElement.addEventListener('error', handleError, { once: true })

      ;(document.head ?? document.documentElement).appendChild(scriptElement)
    })

    this.promises.set(scriptUrl, promise)
    return promise
  }
}
