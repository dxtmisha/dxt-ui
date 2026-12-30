import type {
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoEmbedAbstract } from '../Video/VideoEmbedAbstract'

/** Regions where Dzen Video is popular / Регионы популярности Дзен Видео */
const DZEN_REGIONS: readonly VideoRegion[] = ['russia']

/** Dzen video identifier pattern / Шаблон идентификатора видео Дзен */
const REGEXP_DZEN_ID = /^[A-Za-z0-9_-]{6,64}$/

/**
 * Dzen (Yandex/Dzen) embed-only video provider (`isControl() === false`).
 *
 * Провайдер Дзен Видео в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoDzen extends VideoEmbedAbstract {
  /**
   * Checks whether the source URL belongs to Dzen.
   *
   * Проверяет, принадлежит ли URL Дзен.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `dzen.ru/video/watch/{id}`, `/embed/{id}`, and `/shorts/{id}` URLs.
   *
   * Разбирает URL Дзен Видео.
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

      if (hostname !== 'dzen.ru' && hostname !== 'www.dzen.ru') {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)
      let videoId = ''
      let mediaType: VideoParsedSource['mediaType'] = 'video'

      if (segments[0] === 'video' && segments[1] === 'watch' && segments[2]) {
        videoId = segments[2]
      } else if (segments[0] === 'embed' && segments[1]) {
        videoId = segments[1]
      } else if (segments[0] === 'shorts' && segments[1]) {
        videoId = segments[1]
        mediaType = 'short'
      }

      if (!REGEXP_DZEN_ID.test(videoId)) {
        return undefined
      }

      return {
        provider: 'dzen',
        videoId,
        sourceUrl: url.toString(),
        mediaType
      }
    } catch {
      return undefined
    }
  }

  /**
   * Builds the Dzen embed URL.
   *
   * Формирует URL вставки Дзен.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()
    return videoId ? `https://dzen.ru/embed/${videoId}` : ''
  }

  /**
   * Returns canonical provider name `'dzen'`.
   *
   * Возвращает каноническое имя провайдера `'dzen'`.
   * @returns `'dzen'`
   */
  getProviderName(): VideoProviderName {
    return 'dzen'
  }

  /**
   * Returns regions where Dzen is popular.
   *
   * Возвращает регионы популярности Дзен.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return DZEN_REGIONS
  }

  /**
   * Parses a Dzen URL.
   *
   * Разбирает URL Дзен.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoDzen.parseUrl(source)
  }
}
