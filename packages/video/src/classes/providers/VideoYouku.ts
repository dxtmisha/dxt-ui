import type {
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoEmbedAbstract } from '../Video/VideoEmbedAbstract'

/** Regions where Youku is popular / Регионы популярности Youku */
const YOUKU_REGIONS: readonly VideoRegion[] = ['china']

/** Supported Youku hostnames / Поддерживаемые домены Youku */
const YOUKU_HOSTS = /* #__PURE__ */ new Set([
  'v.youku.com',
  'm.youku.com',
  'player.youku.com'
])

/** Matches Youku `id_XXXX==` segment / Шаблон идентификатора Youku */
const REGEXP_YOUKU_PATH_ID = /id_([A-Za-z0-9=]+)(?:\.html)?$/

/** Strict Youku video ID matcher / Строгий шаблон ID видео Youku */
const REGEXP_YOUKU_ID = /^[A-Za-z0-9=]+$/

/**
 * Youku embed-only video provider (`isControl() === false`).
 *
 * Провайдер Youku в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoYouku extends VideoEmbedAbstract {
  /**
   * Checks whether the source URL belongs to Youku.
   *
   * Проверяет, принадлежит ли URL Youku.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `v.youku.com/v_show/id_*.html`, `m.youku.com/video/id_*.html`, and `player.youku.com/embed/*`.
   *
   * Разбирает URL Youku.
   * @param source candidate URL / проверяемый URL
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  static parseUrl(source: string): VideoParsedSource | undefined {
    try {
      const url = new URL(source.trim())
      if (url.protocol !== 'https:' && url.protocol !== 'http:') {
        return undefined
      }

      const hostname = url.hostname.toLowerCase()

      if (!YOUKU_HOSTS.has(hostname)) {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)
      let videoId = ''

      if (hostname === 'player.youku.com' && segments[0] === 'embed' && segments[1]) {
        videoId = segments[1]
      } else {
        const match = REGEXP_YOUKU_PATH_ID.exec(url.pathname)
        if (match) {
          videoId = match[1]
        }
      }

      if (!videoId || !REGEXP_YOUKU_ID.test(videoId)) {
        return undefined
      }

      return {
        provider: 'youku',
        videoId,
        sourceUrl: url.toString(),
        mediaType: 'video'
      }
    } catch {
      return undefined
    }
  }

  /**
   * Builds the Youku iframe embed URL.
   *
   * Формирует URL вставки Youku.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()
    return videoId ? `https://player.youku.com/embed/${videoId}` : ''
  }

  /**
   * Returns canonical provider name `'youku'`.
   *
   * Возвращает каноническое имя провайдера `'youku'`.
   * @returns `'youku'`
   */
  getProviderName(): VideoProviderName {
    return 'youku'
  }

  /**
   * Returns regions where Youku is popular.
   *
   * Возвращает регионы популярности Youku.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return YOUKU_REGIONS
  }

  /**
   * Parses a Youku URL.
   *
   * Разбирает URL Youku.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoYouku.parseUrl(source)
  }
}
