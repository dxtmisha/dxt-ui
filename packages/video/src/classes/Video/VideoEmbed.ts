import {
  encodeAttribute,
  isDomRuntime,
  isFilled,
  isPrototypeKey,
  isString,
  setElementItem
} from '@dxtmisha/functional-basic'
import type { VideoEmbedOptions } from '../../types/videoTypes'
import type { VideoConfig } from './VideoConfig'

/** Checks for unsafe ASCII control characters (0x00..0x1F, 0x7F) / Проверка на управляющие символы ASCII */
function hasControlCharacters(text: string): boolean {
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index)
    if (code <= 0x1F || code === 0x7F) {
      return true
    }
  }

  return false
}

/** Matches safe blob media URLs (`blob:http(s)://...` or `blob:null/...`) / Шаблон безопасных `blob:` URL */
const REGEXP_SAFE_BLOB_URL = /^blob:(?:https?:\/\/|null\/)/i

/** Matches valid HTML attribute names / Совпадает с допустимыми именами HTML-атрибутов */
const REGEXP_VALID_ATTRIBUTE_NAME = /^[a-z][a-z0-9:_-]*$/i

/** Matches inline event handler attribute names (`on*`) / Совпадает с именами обработчиков событий `on*` */
const REGEXP_EVENT_HANDLER_ATTRIBUTE = /^on/i

/** Default iframe `allow` permissions / Разрешения `allow` для iframe по умолчанию */
const DEFAULT_IFRAME_ALLOW = 'autoplay; encrypted-media; fullscreen; picture-in-picture'

/**
 * SSR-safe helper class for validating URLs, building query strings, normalizing safe embed attributes,
 * serializing `<iframe>` / `<video>` HTML markup, and creating iframe DOM elements.
 *
 * SSR-безопасный вспомогательный класс для валидации URL, сборки query-строк, нормализации безопасных атрибутов,
 * сериализации HTML-разметки `<iframe>` / `<video>` и создания DOM-элементов iframe.
 */
export class VideoEmbed {
  /**
   * Validates whether a URL is safe to place into `src` or `poster` attributes.
   * Rejects `javascript:`, `vbscript:`, `data:text/html`, and ASCII control characters.
   *
   * Проверяет безопасность URL для атрибутов `src` и `poster`.
   * Отклоняет `javascript:`, `vbscript:`, `data:text/html` и управляющие символы ASCII.
   * @param url candidate URL string / проверяемый URL
   * @param allowMediaData whether to allow `blob:` and `data:video/` URLs / разрешать ли `blob:` и `data:video/`
   * @returns true if safe / true, если URL безопасен
   */
  static isSafeUrl(url: string, allowMediaData: boolean = false): boolean {
    if (!isString(url)) {
      return false
    }

    const trimmed = url.trim()

    if (trimmed.length === 0 || hasControlCharacters(trimmed)) {
      return false
    }

    if (trimmed.startsWith('//')) {
      return this.isSafeUrl(`https:${trimmed}`, allowMediaData)
    }

    if (trimmed.startsWith('/\\')) {
      return false
    }

    if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
      return true
    }

    const lower = trimmed.toLowerCase()

    if (allowMediaData && (REGEXP_SAFE_BLOB_URL.test(trimmed) || lower.startsWith('data:video/'))) {
      return true
    }

    try {
      const parsed = new URL(trimmed)
      return parsed.protocol === 'https:' || parsed.protocol === 'http:'
    } catch {
      return false
    }
  }

  /**
   * Serializes an `<iframe>` or `<video>` element descriptor into safe HTML markup.
   * Returns an empty string if `src` is missing or fails URL safety checks.
   *
   * Сериализует атрибуты `<iframe>` или `<video>` в безопасную HTML-разметку.
   * Возвращает пустую строку, если `src` отсутствует или не проходит проверку безопасности.
   * @param tag element tag name / имя HTML-тега
   * @param attributes normalized attributes map / словарь нормализованных атрибутов
   * @returns serialized HTML string / HTML-строка
   */
  static buildHtml(
    tag: 'iframe' | 'video',
    attributes: Record<string, string | boolean | undefined>
  ): string {
    const sourceUrl = attributes.src

    if (!isString(sourceUrl) || !this.isSafeUrl(sourceUrl, tag === 'video')) {
      return ''
    }

    const parts: string[] = []

    for (const [name, value] of Object.entries(attributes)) {
      if (value === undefined || value === false || !this.isSafeAttributeName(name)) {
        continue
      }

      if (value === true) {
        parts.push(name)
      } else {
        parts.push(`${name}="${encodeAttribute(value)}"`)
      }
    }

    const joined = parts.join(' ')
    return `<${tag} ${joined}></${tag}>`
  }

  /**
   * Builds normalized safe attributes for an `<iframe>` embed element.
   *
   * Формирует нормализованные безопасные атрибуты для `<iframe>`.
   * @param embedUrl validated embed URL / URL для вставки
   * @param options user embed options / пользовательские опции вставки
   * @param defaults provider-specific default attributes / атрибуты по умолчанию для провайдера
   * @returns normalized iframe attributes / нормализованные атрибуты iframe
   */
  static buildIframeAttributes(
    embedUrl: string,
    options: VideoEmbedOptions = {},
    defaults: Record<string, string | boolean | undefined> = {}
  ): Record<string, string | boolean | undefined> {
    const attributes: Record<string, string | boolean | undefined> = {
      src: embedUrl,
      width: '100%',
      height: '100%',
      frameborder: '0',
      allow: DEFAULT_IFRAME_ALLOW,
      allowfullscreen: true,
      loading: 'lazy',
      ...defaults
    }

    this.applyEmbedOptions(attributes, options, 'iframe')

    return attributes
  }

  /**
   * Appends query parameters and an optional hash fragment onto a base URL.
   *
   * Добавляет query-параметры и опциональный hash-фрагмент к базовому URL.
   * @param baseUrl base URL string / базовый URL
   * @param parameters query parameters record / словарь query-параметров
   * @param hashFragment optional hash fragment without `#` / опциональный фрагмент без `#`
   * @returns composed URL string / итоговый URL
   */
  static buildUrl(
    baseUrl: string,
    parameters?: Record<string, string | number | boolean | undefined>,
    hashFragment?: string
  ): string {
    try {
      const url = new URL(baseUrl)

      if (parameters) {
        for (const [key, value] of Object.entries(parameters)) {
          if (value !== undefined && key.trim().length > 0) {
            url.searchParams.set(key, String(value))
          }
        }
      }

      if (isFilled(hashFragment)) {
        url.hash = hashFragment.startsWith('#') ? hashFragment.slice(1) : hashFragment
      }

      return url.toString()
    } catch {
      return baseUrl
    }
  }

  /**
   * Builds normalized safe attributes for a native HTML5 `<video>` element.
   *
   * Формирует нормализованные безопасные атрибуты для нативного HTML5-элемента `<video>`.
   * @param sourceUrl direct media URL / прямой URL медиафайла
   * @param config video configuration manager / менеджер конфигурации видео
   * @param options user embed options / пользовательские опции вставки
   * @returns normalized video element attributes / нормализованные атрибуты элемента `<video>`
   */
  static buildVideoAttributes(
    sourceUrl: string,
    config: VideoConfig,
    options: VideoEmbedOptions = {}
  ): Record<string, string | boolean | undefined> {
    const directOptions = config.getProviderOptions()?.direct
    const posterUrl = config.getPoster()
    const attributes: Record<string, string | boolean | undefined> = {
      src: sourceUrl,
      width: '100%',
      height: '100%',
      controls: config.isControls(),
      autoplay: config.isAutoplay(),
      muted: config.isMuted(),
      loop: config.isLoop(),
      playsinline: config.isPlaysInline(),
      preload: config.getPreload(),
      poster: posterUrl && this.isSafeUrl(posterUrl) ? posterUrl : undefined,
      crossorigin: directOptions?.crossOrigin,
      controlslist: directOptions?.controlsList,
      disablepictureinpicture: directOptions?.disablePictureInPicture,
      disableremoteplayback: directOptions?.disableRemotePlayback
    }

    this.applyEmbedOptions(attributes, options, 'video')

    return attributes
  }

  /**
   * Creates an `HTMLIFrameElement` configured with the supplied safe attributes.
   * Returns `undefined` outside DOM runtimes (SSR) or when `src` is unsafe.
   *
   * Создаёт `HTMLIFrameElement` с переданными безопасными атрибутами.
   * Возвращает `undefined` вне DOM-среды (SSR) или при небезопасном `src`.
   * @param attributes normalized iframe attributes / нормализованные атрибуты iframe
   * @returns created iframe element or undefined / созданный элемент iframe или undefined
   */
  static createIframeElement(
    attributes: Record<string, string | boolean | undefined>
  ): HTMLIFrameElement | undefined {
    if (!isDomRuntime()) {
      return undefined
    }

    const sourceUrl = attributes.src

    if (!isString(sourceUrl) || !this.isSafeUrl(sourceUrl)) {
      return undefined
    }

    const iframeElement = document.createElement('iframe')

    for (const [name, value] of Object.entries(attributes)) {
      if (value === undefined || !this.isSafeAttributeName(name)) {
        continue
      }

      if (value === false) {
        iframeElement.removeAttribute(name)
      } else if (value === true) {
        iframeElement.setAttribute(name, '')
      } else {
        setElementItem(iframeElement, name, value)
      }
    }

    return iframeElement
  }

  /**
   * Checks whether an attribute name is syntactically valid, not a prototype key, not `srcdoc`, and not an inline `on*` event handler.
   *
   * Проверяет, что имя атрибута корректно, не является ключом прототипа, `srcdoc` или инлайн-обработчиком `on*`.
   * @param name attribute name / имя атрибута
   * @returns true if safe / true, если имя безопасно
   */
  protected static isSafeAttributeName(name: string): boolean {
    if (isPrototypeKey(name) || name.toLowerCase() === 'srcdoc') {
      return false
    }

    return REGEXP_VALID_ATTRIBUTE_NAME.test(name) && !REGEXP_EVENT_HANDLER_ATTRIBUTE.test(name)
  }

  /**
   * Merges `VideoEmbedOptions` into a mutable attributes map while enforcing safety checks.
   * Applies iframe-only attributes (`allow`, `allowfullscreen`, `loading`, `referrerpolicy`, `sandbox`) only for `'iframe'`.
   *
   * Применяет `VideoEmbedOptions` к карте атрибутов с соблюдением проверок безопасности.
   * Атрибуты только для iframe применяются исключительно для тега `'iframe'`.
   * @param attributes target attributes record / целевая карта атрибутов
   * @param options user embed options / пользовательские опции вставки
   * @param tag target HTML tag / целевой HTML-тег
   */
  protected static applyEmbedOptions(
    attributes: Record<string, string | boolean | undefined>,
    options: VideoEmbedOptions,
    tag: 'iframe' | 'video'
  ): void {
    if (options.width !== undefined) {
      attributes.width = String(options.width)
    }

    if (options.height !== undefined) {
      attributes.height = String(options.height)
    }

    if (isFilled(options.title)) {
      attributes.title = options.title
    }

    if (isFilled(options.className)) {
      attributes.class = options.className
    }

    if (isFilled(options.style)) {
      attributes.style = options.style
    }

    if (tag === 'iframe') {
      if (isFilled(options.allow)) {
        attributes.allow = options.allow
      }

      if (options.allowFullscreen !== undefined) {
        attributes.allowfullscreen = options.allowFullscreen
      }

      if (options.loading !== undefined) {
        attributes.loading = options.loading
      }

      if (isFilled(options.referrerPolicy)) {
        attributes.referrerpolicy = options.referrerPolicy
      }

      if (isFilled(options.sandbox)) {
        attributes.sandbox = options.sandbox
      }
    }

    if (options.attributes) {
      for (const [name, value] of Object.entries(options.attributes)) {
        const lowerName = name.toLowerCase()

        if (
          lowerName === 'src'
          || lowerName === 'srcdoc'
          || !this.isSafeAttributeName(name)
        ) {
          continue
        }

        if (lowerName === 'poster' && value !== undefined && !this.isSafeUrl(String(value))) {
          continue
        }

        if (value === undefined) {
          delete attributes[name]
        } else if (typeof value === 'boolean') {
          attributes[name] = value
        } else {
          attributes[name] = String(value)
        }
      }
    }
  }
}
