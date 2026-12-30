import { ErrorCenterThrow, isDomRuntime } from '@dxtmisha/functional-basic'
import type { CloudflareStreamPlayerInstance, CloudflareStreamWindow } from '../../types/videoSdkTypes'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoScriptLoader } from '../Video/VideoScriptLoader'

/** Cloudflare Stream SDK script URL / URL скрипта Cloudflare Stream SDK */
const CLOUDFLARE_SCRIPT_URL = 'https://embed.cloudflarestream.com/embed/sdk.latest.js'

/** Regions where Cloudflare Stream is popular / Регионы популярности Cloudflare Stream */
const CLOUDFLARE_REGIONS: readonly VideoRegion[] = ['global', 'america', 'europe', 'vietnam']

/** Matches customer-subdomain hostnames / Шаблон поддомена клиента Cloudflare Stream */
const REGEXP_CUSTOMER_HOST = /^customer-([a-z0-9]+)\.cloudflarestream\.com$/i

/** Cloudflare Stream video ID pattern / Шаблон идентификатора видео Cloudflare Stream */
const REGEXP_CLOUDFLARE_VIDEO_ID = /^[A-Za-z0-9_-]{8,128}$/

/** Cloudflare Stream SDK capabilities / Возможности управления Cloudflare Stream */
const CLOUDFLARE_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
  control: true,
  play: true,
  pause: true,
  stop: true,
  seek: true,
  volume: true,
  mute: true,
  playbackRate: true,
  loop: true,
  fullscreen: true,
  pictureInPicture: false,
  hideControls: true
})

/**
 * Cloudflare Stream video controller backed by `sdk.latest.js` (`window.Stream(iframe)`).
 *
 * Контроллер Cloudflare Stream на базе SDK `sdk.latest.js`.
 */
export class VideoCloudflareStream extends VideoAbstract {
  /** Mounted iframe element / Смонтированный iframe */
  protected iframeElement?: HTMLIFrameElement

  /** Active Cloudflare Stream SDK player instance / Активный экземпляр плеера */
  protected player?: CloudflareStreamPlayerInstance

  /** Cleanup callbacks for bound SDK listeners / Функции отписки от событий SDK */
  private cleanupListeners: Array<() => void> = []

  /**
   * Checks whether the source URL belongs to Cloudflare Stream.
   *
   * Проверяет, принадлежит ли URL Cloudflare Stream.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses Cloudflare Stream customer subdomain, `videodelivery.net`, and `watch.cloudflarestream.com` URLs.
   *
   * Разбирает URL Cloudflare Stream.
   * @param source candidate URL / проверяемый URL
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  static parseUrl(source: string): VideoParsedSource | undefined {
    try {
      const url = new URL(source.trim())
      const hostname = url.hostname.toLowerCase()
      const segments = url.pathname.split('/').filter(Boolean)

      if (url.protocol !== 'https:' && url.protocol !== 'http:') {
        return undefined
      }

      const customerMatch = REGEXP_CUSTOMER_HOST.exec(hostname)
      if (customerMatch && segments[0] && REGEXP_CLOUDFLARE_VIDEO_ID.test(segments[0])) {
        return {
          provider: 'cloudflare-stream',
          customerCode: customerMatch[1],
          videoId: segments[0],
          sourceUrl: url.toString(),
          mediaType: 'video'
        }
      }

      if (
        (hostname === 'iframe.videodelivery.net' || hostname === 'watch.cloudflarestream.com')
        && segments[0]
        && REGEXP_CLOUDFLARE_VIDEO_ID.test(segments[0])
      ) {
        return {
          provider: 'cloudflare-stream',
          videoId: segments[0],
          sourceUrl: url.toString(),
          mediaType: 'video'
        }
      }

      return undefined
    } catch {
      return undefined
    }
  }

  /**
   * Returns Cloudflare Stream control capabilities.
   *
   * Возвращает возможности управления Cloudflare Stream.
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    return CLOUDFLARE_CAPABILITIES
  }

  /**
   * Builds the Cloudflare Stream iframe embed URL.
   *
   * Формирует URL вставки Cloudflare Stream.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const customerCode = this.parsedSource?.customerCode
    const baseUrl = customerCode
      ? `https://customer-${customerCode}.cloudflarestream.com/${videoId}/iframe`
      : `https://iframe.videodelivery.net/${videoId}`
    const posterUrl = this.config.getPoster()

    return VideoEmbed.buildUrl(baseUrl, {
      autoplay: this.config.isAutoplay() ? 'true' : undefined,
      muted: this.config.isMuted() ? 'true' : undefined,
      loop: this.config.isLoop() ? 'true' : undefined,
      controls: this.config.isControls() ? 'true' : 'false',
      preload: this.config.getPreload(),
      poster: posterUrl && VideoEmbed.isSafeUrl(posterUrl) ? posterUrl : undefined,
      startTime: this.config.getStartTime() !== undefined ? `${Math.floor(this.config.getStartTime() ?? 0)}s` : undefined
    })
  }

  /**
   * Returns configured poster or Cloudflare Stream's thumbnail URL.
   *
   * Возвращает заданный постер или URL миниатюры Cloudflare Stream.
   * @returns poster URL or undefined / URL обложки или undefined
   */
  override getPosterUrl(): string | undefined {
    const configured = super.getPosterUrl()
    if (configured) {
      return configured
    }

    const videoId = this.getVideoId()
    if (!videoId) {
      return undefined
    }

    const customerCode = this.parsedSource?.customerCode
    return customerCode
      ? `https://customer-${customerCode}.cloudflarestream.com/${videoId}/thumbnails/thumbnail.jpg`
      : `https://videodelivery.net/${videoId}/thumbnails/thumbnail.jpg`
  }

  /**
   * Returns canonical provider name `'cloudflare-stream'`.
   *
   * Возвращает каноническое имя провайдера `'cloudflare-stream'`.
   * @returns `'cloudflare-stream'`
   */
  getProviderName(): VideoProviderName {
    return 'cloudflare-stream'
  }

  /**
   * Returns regions where Cloudflare Stream is popular.
   *
   * Возвращает регионы популярности Cloudflare Stream.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return CLOUDFLARE_REGIONS
  }

  /**
   * Unbinds listeners and removes iframe element.
   *
   * Отписывает слушатели и удаляет iframe.
   */
  protected destroyPlayer(): void {
    for (const cleanup of this.cleanupListeners) {
      cleanup()
    }

    this.cleanupListeners = []
    this.player = undefined
    this.iframeElement?.remove()
    this.iframeElement = undefined
  }

  /**
   * Exits fullscreen mode.
   *
   * Выходит из полноэкранного режима.
   */
  protected async executeExitFullscreen(): Promise<void> {
    if (isDomRuntime() && document.fullscreenElement && document.exitFullscreen) {
      await document.exitFullscreen()
    }
  }

  /**
   * Pauses playback.
   *
   * Ставит воспроизведение на паузу.
   */
  protected executePause(): void {
    this.player?.pause()
  }

  /**
   * Starts playback.
   *
   * Запускает воспроизведение.
   */
  protected async executePlay(): Promise<void> {
    await this.player?.play()
  }

  /**
   * Requests fullscreen on iframe element.
   *
   * Запрашивает полноэкранный режим на iframe.
   */
  protected async executeRequestFullscreen(): Promise<void> {
    if (this.iframeElement?.requestFullscreen) {
      await this.iframeElement.requestFullscreen()
    }
  }

  /**
   * Seeks playback to specified seconds.
   *
   * Перематывает видео на указанную секунду.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected executeSeek(seconds: number): void {
    if (this.player) {
      this.player.currentTime = seconds
    }
  }

  /**
   * Sets loop flag.
   *
   * Устанавливает флаг повтора.
   * @param loop loop flag / флаг повтора
   */
  protected executeSetLoop(loop: boolean): void {
    if (this.player) {
      this.player.loop = loop
    }
  }

  /**
   * Sets mute state.
   *
   * Устанавливает беззвучный режим.
   * @param muted muted flag / флаг без звука
   */
  protected executeSetMuted(muted: boolean): void {
    if (this.player) {
      this.player.muted = muted
    }
  }

  /**
   * Sets playback rate.
   *
   * Устанавливает скорость воспроизведения.
   * @param rate playback rate / скорость воспроизведения
   */
  protected executeSetPlaybackRate(rate: number): void {
    if (this.player) {
      this.player.playbackRate = rate
    }
  }

  /**
   * Sets volume in `[0, 1]`.
   *
   * Устанавливает громкость в `[0, 1]`.
   * @param volume normalized volume / нормализованная громкость
   */
  protected executeSetVolume(volume: number): void {
    if (this.player) {
      this.player.volume = volume
    }
  }

  /**
   * Stops playback and rewinds to start.
   *
   * Останавливает воспроизведение и перематывает в начало.
   */
  protected executeStop(): void {
    if (this.player) {
      this.player.pause()
      this.player.currentTime = 0
    }
  }

  /**
   * Reads fresh state from Cloudflare Stream player.
   *
   * Считывает состояние с плеера Cloudflare Stream.
   */
  protected executeSyncState(): void {
    if (!this.player) {
      return
    }

    this.updateTime(this.player.currentTime, this.player.duration)
    this.updateVolume(this.player.volume, this.player.muted)
    this.updatePlaybackRate(this.player.playbackRate)
    this.state.setLoop(this.player.loop)
  }

  /**
   * Loads Cloudflare Stream SDK, mounts iframe, applies initial options, and binds events.
   *
   * Загружает SDK Cloudflare Stream, монтирует iframe, применяет начальные опции и привязывает события.
   * @param element container element / контейнер DOM
   * @param revision mount revision / ревизия монтирования
   */
  protected async mountPlayer(element: HTMLElement, revision: number): Promise<void> {
    if (!isDomRuntime()) {
      return
    }

    const cloudflareWindow = window as CloudflareStreamWindow
    await VideoScriptLoader.load(CLOUDFLARE_SCRIPT_URL, {
      checkReady: () => typeof cloudflareWindow.Stream === 'function'
    })

    if (revision !== this.revision || this.destroyed) {
      return
    }

    if (typeof cloudflareWindow.Stream !== 'function') {
      ErrorCenterThrow.on({
        group: 'video',
        code: 'sdkUnavailable',
        message: 'Cloudflare Stream SDK failed to expose window.Stream.'
      })
    }

    const iframeElement = VideoEmbed.createIframeElement(this.getEmbedAttributes())

    if (!iframeElement) {
      return
    }

    this.iframeElement = iframeElement
    element.replaceChildren(iframeElement)

    const player = cloudflareWindow.Stream(iframeElement)
    this.player = player

    const initialVolume = this.config.getVolume()
    if (Number.isFinite(initialVolume)) {
      player.volume = initialVolume
    }
    player.muted = this.config.isMuted()
    const initialRate = this.config.getPlaybackRate()
    if (Number.isFinite(initialRate)) {
      player.playbackRate = initialRate
    }
    player.loop = this.config.isLoop()

    this.bindPlayerEvents(player)
    this.executeSyncState()
    this.markReady()
  }

  /**
   * Parses a Cloudflare Stream URL.
   *
   * Разбирает URL Cloudflare Stream.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoCloudflareStream.parseUrl(source)
  }

  /**
   * Attaches Cloudflare Stream event listeners guarded against destroyed/stale instances.
   *
   * Привязывает слушатели событий Cloudflare Stream с защитой от устаревших экземпляров.
   * @param player SDK player instance / экземпляр плеера SDK
   */
  private bindPlayerEvents(player: CloudflareStreamPlayerInstance): void {
    const add = (eventName: string, callback: EventListener): void => {
      const guardedCallback: EventListener = (event) => {
        if (this.destroyed || this.player !== player) {
          return
        }
        callback(event)
      }

      player.addEventListener(eventName, guardedCallback)
      this.cleanupListeners.push(() => player.removeEventListener(eventName, guardedCallback))
    }

    add('play', () => {
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: player.currentTime })
    })

    add('pause', () => {
      if (!player.ended) {
        this.updateStatus('paused')
        this.events.emit('pause', { currentTime: player.currentTime })
      }
    })

    add('ended', () => {
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: player.currentTime })
    })

    add('waiting', () => {
      this.updateStatus('buffering')
    })

    add('timeupdate', () => {
      this.updateTime(player.currentTime, player.duration)
    })

    add('durationchange', () => {
      this.updateTime(player.currentTime, player.duration)
    })

    add('volumechange', () => {
      this.updateVolume(player.volume, player.muted)
    })

    add('ratechange', () => {
      this.updatePlaybackRate(player.playbackRate)
    })

    add('seeked', () => {
      this.state.setCurrentTime(player.currentTime)
      this.events.emit('seeked', { currentTime: player.currentTime })
    })

    add('error', (event) => {
      this.reportError('cloudflareStreamError', 'Cloudflare Stream player error.', event)
    })
  }
}
