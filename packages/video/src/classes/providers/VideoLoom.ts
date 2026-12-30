import { parseVideoTime } from '../../functions/parseVideoTime'
import type {
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoEmbedAbstract } from '../Video/VideoEmbedAbstract'

/** Regions where Loom is popular / Регионы популярности Loom */
const LOOM_REGIONS: readonly VideoRegion[] = ['global', 'america', 'europe']

/** Loom video ID pattern / Шаблон идентификатора видео Loom */
const REGEXP_LOOM_ID = /^[A-Za-z0-9]{16,64}$/

/**
 * Loom embed-only video provider (`isControl() === false`).
 *
 * Провайдер Loom в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoLoom extends VideoEmbedAbstract {
  /**
   * Checks whether the source URL belongs to Loom.
   *
   * Проверяет, принадлежит ли URL Loom.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `loom.com/share/{id}` and `loom.com/embed/{id}` URLs.
   *
   * Разбирает URL Loom.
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

      if (hostname !== 'loom.com' && hostname !== 'www.loom.com') {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)

      if ((segments[0] === 'share' || segments[0] === 'embed') && segments[1] && REGEXP_LOOM_ID.test(segments[1])) {
        return {
          provider: 'loom',
          videoId: segments[1],
          sourceUrl: url.toString(),
          startTime: parseVideoTime(url.searchParams.get('t')),
          mediaType: 'video'
        }
      }

      return undefined
    } catch {
      return undefined
    }
  }

  /**
   * Builds the Loom iframe embed URL.
   *
   * Формирует URL вставки Loom.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const startTime = this.config.getStartTime() ?? this.parsedSource?.startTime

    return VideoEmbed.buildUrl(`https://www.loom.com/embed/${videoId}`, {
      autoplay: this.config.isAutoplay() ? 1 : undefined,
      muted: this.config.isMuted() ? 1 : undefined,
      t: startTime !== undefined && startTime > 0 ? Math.floor(startTime) : undefined
    })
  }

  /**
   * Returns configured poster or Loom's CDN thumbnail URL.
   *
   * Возвращает заданный постер или URL миниатюры Loom.
   * @returns poster URL or undefined / URL обложки или undefined
   */
  override getPosterUrl(): string | undefined {
    const configured = super.getPosterUrl()
    if (configured) {
      return configured
    }

    const videoId = this.getVideoId()
    return videoId ? `https://cdn.loom.com/sessions/thumbnails/${videoId}-00001.jpg` : undefined
  }

  /**
   * Returns canonical provider name `'loom'`.
   *
   * Возвращает каноническое имя провайдера `'loom'`.
   * @returns `'loom'`
   */
  getProviderName(): VideoProviderName {
    return 'loom'
  }

  /**
   * Returns regions where Loom is popular.
   *
   * Возвращает регионы популярности Loom.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return LOOM_REGIONS
  }

  /**
   * Parses a Loom URL.
   *
   * Разбирает URL Loom.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoLoom.parseUrl(source)
  }
}
