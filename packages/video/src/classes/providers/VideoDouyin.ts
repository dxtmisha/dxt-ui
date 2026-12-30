import type {
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoEmbedAbstract } from '../Video/VideoEmbedAbstract'

/** Regions where Douyin is popular / Регионы популярности Douyin */
const DOUYIN_REGIONS: readonly VideoRegion[] = ['china']

/** Supported Douyin hostnames / Поддерживаемые домены Douyin */
const DOUYIN_HOSTS = /* #__PURE__ */ new Set([
  'douyin.com',
  'www.douyin.com',
  'open.douyin.com',
  'iesdouyin.com',
  'www.iesdouyin.com'
])

/** Numeric Douyin video ID matcher / Шаблон числового ID видео Douyin */
const REGEXP_DOUYIN_ID = /^\d+$/

/**
 * Douyin embed-only video provider (`isControl() === false`).
 *
 * Провайдер Douyin в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoDouyin extends VideoEmbedAbstract {
  /**
   * Checks whether the source URL belongs to Douyin.
   *
   * Проверяет, принадлежит ли URL Douyin.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `douyin.com/video/{id}`, `open.douyin.com/player/video?vid={id}`, and `iesdouyin.com/share/video/{id}` URLs.
   *
   * Разбирает URL Douyin.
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

      if (!DOUYIN_HOSTS.has(hostname)) {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)
      let videoId = ''

      if (hostname === 'open.douyin.com' && segments[0] === 'player' && segments[1] === 'video') {
        videoId = url.searchParams.get('vid') ?? ''
      } else if (segments[0] === 'video' && segments[1]) {
        videoId = segments[1]
      } else if (segments[0] === 'share' && segments[1] === 'video' && segments[2]) {
        videoId = segments[2]
      }

      if (!REGEXP_DOUYIN_ID.test(videoId)) {
        return undefined
      }

      return {
        provider: 'douyin',
        videoId,
        sourceUrl: url.toString(),
        mediaType: 'short'
      }
    } catch {
      return undefined
    }
  }

  /**
   * Builds the Douyin open platform iframe player URL.
   *
   * Формирует URL iframe-плеера Douyin.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const douyinOptions = this.config.getProviderOptions()?.douyin

    return VideoEmbed.buildUrl('https://open.douyin.com/player/video', {
      vid: videoId,
      autoplay: this.config.isAutoplay() ? 1 : 0,
      ...douyinOptions?.query
    })
  }

  /**
   * Returns canonical provider name `'douyin'`.
   *
   * Возвращает каноническое имя провайдера `'douyin'`.
   * @returns `'douyin'`
   */
  getProviderName(): VideoProviderName {
    return 'douyin'
  }

  /**
   * Returns regions where Douyin is popular.
   *
   * Возвращает регионы популярности Douyin.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return DOUYIN_REGIONS
  }

  /**
   * Sets Douyin's recommended `referrerpolicy="unsafe-url"` default attribute.
   *
   * Задаёт рекомендуемый для Douyin атрибут `referrerpolicy="unsafe-url"`.
   * @returns default iframe attributes / стандартные атрибуты iframe
   */
  protected getDefaultEmbedAttributes(): Record<string, string | boolean | undefined> {
    return {
      referrerpolicy: 'unsafe-url'
    }
  }

  /**
   * Parses a Douyin URL.
   *
   * Разбирает URL Douyin.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoDouyin.parseUrl(source)
  }
}
