import { parseVideoTime } from '../../functions/parseVideoTime'
import type {
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoEmbedAbstract } from '../Video/VideoEmbedAbstract'

/** Regions where Bilibili is popular / Регионы популярности Bilibili */
const BILIBILI_REGIONS: readonly VideoRegion[] = ['china']

/** Supported Bilibili hostnames / Поддерживаемые домены Bilibili */
const BILIBILI_HOSTS = /* #__PURE__ */ new Set([
  'bilibili.com',
  'www.bilibili.com',
  'm.bilibili.com',
  'player.bilibili.com'
])

/** Bilibili BV ID matcher / Шаблон BV-идентификатора Bilibili */
const REGEXP_BILIBILI_BVID = /^BV[A-Za-z0-9]+$/

/** Bilibili AV ID matcher / Шаблон AV-идентификатора Bilibili */
const REGEXP_BILIBILI_AVID = /^av(\d+)$/i

/**
 * Bilibili embed-only video provider (`isControl() === false`).
 * Supports `bvid`, `aid`, `cid`, `p` (page), `danmaku`, `high_quality`, `autoplay`, `muted`, and `t`.
 *
 * Провайдер Bilibili в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoBilibili extends VideoEmbedAbstract {
  /**
   * Checks whether the source URL belongs to Bilibili.
   *
   * Проверяет, принадлежит ли URL Bilibili.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `bilibili.com/video/BV...`, `/video/av...`, and `player.bilibili.com/player.html` URLs.
   *
   * Разбирает URL Bilibili.
   * @param source candidate URL / проверяемый URL
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  static parseUrl(source: string): VideoParsedSource | undefined {
    try {
      const url = new URL(source.trim())
      const hostname = url.hostname.toLowerCase()

      if (url.protocol !== 'https:' && url.protocol !== 'http:') {
        return undefined
      }

      if (!BILIBILI_HOSTS.has(hostname)) {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)
      const pageValue = Number(url.searchParams.get('p') ?? url.searchParams.get('page') ?? '')
      const page = Number.isInteger(pageValue) && pageValue > 0 ? pageValue : undefined
      const contentId = url.searchParams.get('cid') ?? undefined
      const startTime = parseVideoTime(url.searchParams.get('t'))

      if (hostname === 'player.bilibili.com') {
        const bvid = url.searchParams.get('bvid')
        const aid = url.searchParams.get('aid')

        if (bvid && REGEXP_BILIBILI_BVID.test(bvid)) {
          return {
            provider: 'bilibili',
            videoId: bvid,
            contentId,
            page,
            startTime,
            sourceUrl: url.toString(),
            mediaType: 'video',
            metadata: { idType: 'bvid' }
          }
        }

        if (aid && /^\d+$/.test(aid)) {
          return {
            provider: 'bilibili',
            videoId: aid,
            contentId,
            page,
            startTime,
            sourceUrl: url.toString(),
            mediaType: 'video',
            metadata: { idType: 'aid' }
          }
        }

        return undefined
      }

      if (segments[0] === 'video' && segments[1]) {
        if (REGEXP_BILIBILI_BVID.test(segments[1])) {
          return {
            provider: 'bilibili',
            videoId: segments[1],
            contentId,
            page,
            startTime,
            sourceUrl: url.toString(),
            mediaType: 'video',
            metadata: { idType: 'bvid' }
          }
        }

        const avidMatch = REGEXP_BILIBILI_AVID.exec(segments[1])
        if (avidMatch) {
          return {
            provider: 'bilibili',
            videoId: avidMatch[1],
            contentId,
            page,
            startTime,
            sourceUrl: url.toString(),
            mediaType: 'video',
            metadata: { idType: 'aid' }
          }
        }
      }

      return undefined
    } catch {
      return undefined
    }
  }

  /**
   * Builds the Bilibili external iframe player URL.
   *
   * Формирует URL внешнего iframe-плеера Bilibili.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const bilibiliOptions = this.config.getProviderOptions()?.bilibili
    const isAid = this.parsedSource?.metadata?.idType === 'aid'
    const startTime = this.config.getStartTime() ?? this.parsedSource?.startTime

    return VideoEmbed.buildUrl('https://player.bilibili.com/player.html', {
      isOutside: true,
      bvid: isAid ? undefined : videoId,
      aid: isAid ? videoId : undefined,
      cid: this.parsedSource?.contentId,
      p: this.parsedSource?.page,
      autoplay: this.config.isAutoplay() ? 1 : 0,
      muted: this.config.isMuted() ? 1 : 0,
      t: startTime !== undefined && startTime > 0 ? Math.floor(startTime) : undefined,
      danmaku: bilibiliOptions?.danmaku !== undefined ? (bilibiliOptions.danmaku ? 1 : 0) : undefined,
      high_quality: bilibiliOptions?.highQuality ? 1 : undefined,
      ...bilibiliOptions?.query
    })
  }

  /**
   * Returns canonical provider name `'bilibili'`.
   *
   * Возвращает каноническое имя провайдера `'bilibili'`.
   * @returns `'bilibili'`
   */
  getProviderName(): VideoProviderName {
    return 'bilibili'
  }

  /**
   * Returns regions where Bilibili is popular.
   *
   * Возвращает регионы популярности Bilibili.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return BILIBILI_REGIONS
  }

  /**
   * Parses a Bilibili URL.
   *
   * Разбирает URL Bilibili.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoBilibili.parseUrl(source)
  }
}
