import type {
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoEmbedAbstract } from '../Video/VideoEmbedAbstract'

/** Regions where OK.ru is popular / Регионы популярности OK.ru */
const OK_REGIONS: readonly VideoRegion[] = ['russia']

/** Numeric OK.ru video ID matcher / Шаблон числового ID видео OK.ru */
const REGEXP_OK_ID = /^\d+$/

/** Supported OK.ru hostnames / Поддерживаемые домены OK.ru */
const OK_HOSTS = /* #__PURE__ */ new Set([
  'ok.ru',
  'www.ok.ru',
  'm.ok.ru',
  'odnoklassniki.ru',
  'www.odnoklassniki.ru'
])

/**
 * OK.ru (Odnoklassniki) embed-only video provider (`isControl() === false`).
 *
 * Провайдер OK.ru (Одноклассники) в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoOk extends VideoEmbedAbstract {
  /**
   * Checks whether the source URL belongs to OK.ru.
   *
   * Проверяет, принадлежит ли URL OK.ru.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `ok.ru/video`, `/videoembed`, `/live`, and `odnoklassniki.ru/video` URLs.
   *
   * Разбирает URL OK.ru и Одноклассников.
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

      if (!OK_HOSTS.has(hostname)) {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)
      let videoId = ''
      let mediaType: VideoParsedSource['mediaType'] = 'video'

      if ((segments[0] === 'video' || segments[0] === 'videoembed') && segments[1]) {
        videoId = segments[1]
      } else if (segments[0] === 'live' && segments[1]) {
        videoId = segments[1]
        mediaType = 'live'
      }

      if (!REGEXP_OK_ID.test(videoId)) {
        return undefined
      }

      return {
        provider: 'ok',
        videoId,
        sourceUrl: url.toString(),
        mediaType
      }
    } catch {
      return undefined
    }
  }

  /**
   * Builds the OK.ru embed URL.
   *
   * Формирует URL вставки OK.ru.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()
    return videoId ? `https://ok.ru/videoembed/${videoId}` : ''
  }

  /**
   * Returns canonical provider name `'ok'`.
   *
   * Возвращает каноническое имя провайдера `'ok'`.
   * @returns `'ok'`
   */
  getProviderName(): VideoProviderName {
    return 'ok'
  }

  /**
   * Returns regions where OK.ru is popular.
   *
   * Возвращает регионы популярности OK.ru.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return OK_REGIONS
  }

  /**
   * Parses an OK.ru URL.
   *
   * Разбирает URL OK.ru.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoOk.parseUrl(source)
  }
}
