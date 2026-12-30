import type {
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoEmbedAbstract } from '../Video/VideoEmbedAbstract'

/** Regions where Facebook Video is popular / Регионы популярности Facebook Video */
const FACEBOOK_REGIONS: readonly VideoRegion[] = ['global', 'america', 'europe', 'vietnam']

/** Strictly allowed Facebook hostnames / Строго разрешённые домены Facebook */
const FACEBOOK_HOSTS = /* #__PURE__ */ new Set([
  'facebook.com',
  'www.facebook.com',
  'm.facebook.com',
  'fb.watch'
])

/** Numeric Facebook video ID pattern / Шаблон числового ID видео Facebook */
const REGEXP_FACEBOOK_NUMERIC_ID = /^\d+$/

/** Short `fb.watch` slug pattern / Шаблон короткого идентификатора `fb.watch` */
const REGEXP_FACEBOOK_SHORT_ID = /^[A-Za-z0-9_-]+$/

/** Matches Facebook `/videos/{id}` or `/reel/{id}` paths / Шаблон пути `/videos/` или `/reel/` */
const REGEXP_FACEBOOK_MEDIA_PATH = /\/(?:videos|reel)\/(\d+)/

/**
 * Checks whether an arbitrary URL points to a valid Facebook host.
 *
 * Проверяет, указывает ли URL на допустимый домен Facebook.
 * @param candidateUrl URL string to check / проверяемый URL
 * @returns true if host is Facebook / true, если домен принадлежит Facebook
 */
function isFacebookHost(candidateUrl: string): boolean {
  try {
    const parsed = new URL(candidateUrl)
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:')
      && FACEBOOK_HOSTS.has(parsed.hostname.toLowerCase())
  } catch {
    return false
  }
}

/**
 * Facebook Video embed-only provider (`isControl() === false`).
 * Strictly validates that the embedded `href` points to a Facebook hostname.
 *
 * Провайдер Facebook Video в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoFacebook extends VideoEmbedAbstract {
  /**
   * Checks whether the source URL belongs to Facebook Video.
   *
   * Проверяет, принадлежит ли URL Facebook Video.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses Facebook `/videos/`, `/watch/?v=`, `/reel/`, `fb.watch/`, and `/plugins/video.php?href=` URLs.
   *
   * Разбирает URL видео Facebook.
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

      if (!FACEBOOK_HOSTS.has(hostname)) {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)

      if (hostname === 'fb.watch' && segments[0] && REGEXP_FACEBOOK_SHORT_ID.test(segments[0])) {
        return {
          provider: 'facebook',
          videoId: segments[0],
          sourceUrl: url.toString(),
          mediaType: 'video'
        }
      }

      if (url.pathname === '/plugins/video.php') {
        const href = url.searchParams.get('href') ?? ''
        if (!isFacebookHost(href)) {
          return undefined
        }

        const nestedUrl = new URL(href)
        if (nestedUrl.pathname === '/plugins/video.php') {
          return undefined
        }

        const nestedHostname = nestedUrl.hostname.toLowerCase()
        const nestedSegments = nestedUrl.pathname.split('/').filter(Boolean)
        const nestedMatch = REGEXP_FACEBOOK_MEDIA_PATH.exec(nestedUrl.pathname)
        let videoId = ''

        if (nestedMatch?.[1]) {
          videoId = nestedMatch[1]
        } else if (nestedSegments[0] === 'watch') {
          const watchId = nestedUrl.searchParams.get('v') ?? ''
          if (REGEXP_FACEBOOK_NUMERIC_ID.test(watchId)) {
            videoId = watchId
          }
        } else if (nestedHostname === 'fb.watch' && nestedSegments[0] && REGEXP_FACEBOOK_SHORT_ID.test(nestedSegments[0])) {
          videoId = nestedSegments[0]
        }

        if (!videoId) {
          return undefined
        }

        return {
          provider: 'facebook',
          videoId,
          sourceUrl: nestedUrl.toString(),
          mediaType: 'video'
        }
      }

      if (segments[0] === 'watch') {
        const videoId = url.searchParams.get('v') ?? ''
        if (!REGEXP_FACEBOOK_NUMERIC_ID.test(videoId)) {
          return undefined
        }

        return {
          provider: 'facebook',
          videoId,
          sourceUrl: url.toString(),
          mediaType: 'video'
        }
      }

      if (segments[0] === 'reel' && segments[1] && REGEXP_FACEBOOK_NUMERIC_ID.test(segments[1])) {
        return {
          provider: 'facebook',
          videoId: segments[1],
          sourceUrl: url.toString(),
          mediaType: 'short'
        }
      }

      const videosIndex = segments.indexOf('videos')
      if (videosIndex !== -1 && segments[videosIndex + 1]) {
        const candidateId = segments[videosIndex + 1]
        if (REGEXP_FACEBOOK_NUMERIC_ID.test(candidateId)) {
          return {
            provider: 'facebook',
            videoId: candidateId,
            sourceUrl: url.toString(),
            mediaType: 'video'
          }
        }
      }

      return undefined
    } catch {
      return undefined
    }
  }

  /**
   * Builds the Facebook `plugins/video.php` iframe URL.
   *
   * Формирует URL вставки Facebook Video.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const sourceUrl = this.parsedSource?.sourceUrl

    if (!sourceUrl || !isFacebookHost(sourceUrl)) {
      return ''
    }

    const facebookOptions = this.config.getProviderOptions()?.facebook
    const startTime = this.config.getStartTime() ?? this.parsedSource?.startTime

    return VideoEmbed.buildUrl('https://www.facebook.com/plugins/video.php', {
      href: sourceUrl,
      show_text: facebookOptions?.showText ? 'true' : 'false',
      app_id: facebookOptions?.appId,
      t: startTime !== undefined && startTime > 0 ? Math.floor(startTime) : undefined,
      ...facebookOptions?.query
    })
  }

  /**
   * Returns canonical provider name `'facebook'`.
   *
   * Возвращает каноническое имя провайдера `'facebook'`.
   * @returns `'facebook'`
   */
  getProviderName(): VideoProviderName {
    return 'facebook'
  }

  /**
   * Returns regions where Facebook Video is popular.
   *
   * Возвращает регионы популярности Facebook Video.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return FACEBOOK_REGIONS
  }

  /**
   * Parses a Facebook Video URL.
   *
   * Разбирает URL Facebook Video.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoFacebook.parseUrl(source)
  }
}
