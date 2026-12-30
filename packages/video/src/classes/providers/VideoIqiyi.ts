import type {
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoEmbedAbstract } from '../Video/VideoEmbedAbstract'

/** Regions where iQIYI is popular / Регионы популярности iQIYI */
const IQIYI_REGIONS: readonly VideoRegion[] = ['china', 'vietnam']

/** Supported iQIYI hostnames / Поддерживаемые домены iQIYI */
const IQIYI_HOSTS = /* #__PURE__ */ new Set([
  'iqiyi.com',
  'www.iqiyi.com',
  'm.iqiyi.com',
  'open.iqiyi.com',
  'iq.com',
  'www.iq.com'
])

/** Valid iQIYI video/tv identifier pattern / Шаблон идентификатора видео/tvId iQIYI */
const REGEXP_IQIYI_ID = /^[A-Za-z0-9_-]+$/

/** Matches `iqiyi.com/v_*.html` watch path / Шаблон пути просмотра `iqiyi.com` */
const REGEXP_IQIYI_WATCH = /\/v_([A-Za-z0-9]+)\.html$/i

/** Matches `iq.com/play/*` international path / Шаблон пути международного `iq.com` */
const REGEXP_IQIYI_INTERNATIONAL = /\/play\/(?:[^/]+-)?([A-Za-z0-9]+)\/?$/i

/**
 * iQIYI embed-only video provider (`isControl() === false`).
 *
 * Провайдер iQIYI в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoIqiyi extends VideoEmbedAbstract {
  /**
   * Checks whether the source URL belongs to iQIYI.
   *
   * Проверяет, принадлежит ли URL iQIYI.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `open.iqiyi.com/developer/player_js/coopPlayerIndex.html`, `iqiyi.com/v_*.html`, and `iq.com/play/*` URLs.
   *
   * Разбирает URL iQIYI.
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

      if (!IQIYI_HOSTS.has(hostname)) {
        return undefined
      }

      if (hostname === 'open.iqiyi.com') {
        const videoId = url.searchParams.get('vid') ?? ''
        const rawTvId = url.searchParams.get('tvId')
        const tvId = rawTvId && REGEXP_IQIYI_ID.test(rawTvId) ? rawTvId : undefined
        const accessToken = url.searchParams.get('accessToken') ?? undefined

        if (!REGEXP_IQIYI_ID.test(videoId)) {
          return undefined
        }

        return {
          provider: 'iqiyi',
          videoId,
          tvId,
          hash: accessToken,
          sourceUrl: url.toString(),
          mediaType: 'video'
        }
      }

      const watchMatch = REGEXP_IQIYI_WATCH.exec(url.pathname)
      if (watchMatch) {
        return {
          provider: 'iqiyi',
          videoId: watchMatch[1],
          sourceUrl: url.toString(),
          mediaType: 'video'
        }
      }

      const internationalMatch = REGEXP_IQIYI_INTERNATIONAL.exec(url.pathname)
      if ((hostname === 'iq.com' || hostname === 'www.iq.com') && internationalMatch) {
        return {
          provider: 'iqiyi',
          videoId: internationalMatch[1],
          sourceUrl: url.toString(),
          mediaType: 'video',
          metadata: { international: 'true' }
        }
      }

      return undefined
    } catch {
      return undefined
    }
  }

  /**
   * Builds the iQIYI open platform iframe player URL.
   *
   * Формирует URL вставки iQIYI.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const iqiyiOptions = this.config.getProviderOptions()?.iqiyi
    const international = iqiyiOptions?.international ?? this.parsedSource?.metadata?.international === 'true'

    return VideoEmbed.buildUrl('https://open.iqiyi.com/developer/player_js/coopPlayerIndex.html', {
      vid: videoId,
      tvId: iqiyiOptions?.tvId ?? this.parsedSource?.tvId,
      accessToken: iqiyiOptions?.accessToken ?? this.parsedSource?.hash,
      site: 'iqiyi',
      intl: international ? 'true' : 'false',
      ...iqiyiOptions?.query
    })
  }

  /**
   * Returns canonical provider name `'iqiyi'`.
   *
   * Возвращает каноническое имя провайдера `'iqiyi'`.
   * @returns `'iqiyi'`
   */
  getProviderName(): VideoProviderName {
    return 'iqiyi'
  }

  /**
   * Returns regions where iQIYI is popular.
   *
   * Возвращает регионы популярности iQIYI.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return IQIYI_REGIONS
  }

  /**
   * Parses an iQIYI URL.
   *
   * Разбирает URL iQIYI.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoIqiyi.parseUrl(source)
  }
}
