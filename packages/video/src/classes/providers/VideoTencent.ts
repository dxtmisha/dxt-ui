import type {
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoEmbedAbstract } from '../Video/VideoEmbedAbstract'

/** Regions where Tencent Video is popular / Регионы популярности Tencent Video */
const TENCENT_REGIONS: readonly VideoRegion[] = ['china']

/** Tencent video ID pattern / Шаблон идентификатора видео Tencent Video */
const REGEXP_TENCENT_ID = /^[A-Za-z0-9]+$/

/**
 * Tencent Video (`v.qq.com`) embed-only video provider (`isControl() === false`).
 *
 * Провайдер Tencent Video (`v.qq.com`) в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoTencent extends VideoEmbedAbstract {
  /**
   * Checks whether the source URL belongs to Tencent Video.
   *
   * Проверяет, принадлежит ли URL Tencent Video.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `v.qq.com/x/page/{vid}.html`, `/x/cover/{cid}/{vid}.html`, and `/txp/iframe/player.html?vid={vid}`.
   *
   * Разбирает URL Tencent Video.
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

      if (hostname !== 'v.qq.com' && hostname !== 'm.v.qq.com') {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)
      let videoId = ''
      let contentId: string | undefined

      if (segments[0] === 'txp' && segments[1] === 'iframe' && segments[2] === 'player.html') {
        videoId = url.searchParams.get('vid') ?? ''
      } else if (segments[0] === 'x' && segments[1] === 'page' && segments[2]) {
        videoId = segments[2].replace(/\.html$/i, '')
      } else if (segments[0] === 'x' && segments[1] === 'cover' && segments[3]) {
        contentId = REGEXP_TENCENT_ID.test(segments[2]) ? segments[2] : undefined
        videoId = segments[3].replace(/\.html$/i, '')
      } else if (segments[0] === 'x' && segments[1] === 'cover' && segments[2]) {
        videoId = segments[2].replace(/\.html$/i, '')
      }

      if (!REGEXP_TENCENT_ID.test(videoId)) {
        return undefined
      }

      return {
        provider: 'tencent',
        videoId,
        contentId,
        sourceUrl: url.toString(),
        mediaType: 'video'
      }
    } catch {
      return undefined
    }
  }

  /**
   * Builds the Tencent Video `txp` iframe player URL.
   *
   * Формирует URL вставки Tencent Video.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    return VideoEmbed.buildUrl('https://v.qq.com/txp/iframe/player.html', {
      vid: videoId,
      auto: this.config.isAutoplay() ? 1 : 0
    })
  }

  /**
   * Returns canonical provider name `'tencent'`.
   *
   * Возвращает каноническое имя провайдера `'tencent'`.
   * @returns `'tencent'`
   */
  getProviderName(): VideoProviderName {
    return 'tencent'
  }

  /**
   * Returns regions where Tencent Video is popular.
   *
   * Возвращает регионы популярности Tencent Video.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return TENCENT_REGIONS
  }

  /**
   * Parses a Tencent Video URL.
   *
   * Разбирает URL Tencent Video.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoTencent.parseUrl(source)
  }
}
