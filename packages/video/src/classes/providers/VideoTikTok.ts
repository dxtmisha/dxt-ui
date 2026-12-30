import { isDomRuntime, isObjectNotArray } from '@dxtmisha/functional-basic'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'

/** TikTok embed player origin / Origin встроенного плеера TikTok */
const TIKTOK_ORIGIN = 'https://www.tiktok.com'

/** Numeric TikTok video ID matcher / Шаблон числового ID видео TikTok */
const REGEXP_TIKTOK_ID = /^\d+$/

/** Regions where TikTok is dominant / Регионы популярности TikTok */
const TIKTOK_REGIONS: readonly VideoRegion[] = ['global', 'america', 'europe', 'vietnam']

/** TikTok Embed Player v1 postMessage capabilities / Возможности TikTok Embed Player v1 */
const TIKTOK_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
  control: true,
  play: true,
  pause: true,
  stop: true,
  seek: true,
  volume: false,
  mute: true,
  playbackRate: false,
  loop: false,
  fullscreen: true,
  pictureInPicture: false,
  hideControls: true
})

/**
 * TikTok video controller implementing the official Embed Player v1 `postMessage` protocol
 * (`{ type, value, 'x-tiktok-player': true }`) with strict origin and `event.source` isolation.
 *
 * Контроллер TikTok на базе официального протокола `postMessage` плеера Embed Player v1
 * с проверкой `origin` и `event.source` для изоляции нескольких экземпляров.
 */
export class VideoTikTok extends VideoAbstract {
  /** Mounted TikTok iframe element / Смонтированный iframe TikTok */
  protected iframeElement?: HTMLIFrameElement

  /** Deferred play request queued before TikTok `onPlayerReady` fires / Отложенный запрос запуска до `onPlayerReady` */
  protected pendingPlay: boolean = false

  /** Bound window message handler / Привязанный обработчик `window.message` */
  private messageListener?: (event: MessageEvent) => void

  /**
   * Checks whether the source URL belongs to TikTok.
   *
   * Проверяет, принадлежит ли URL TikTok.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses TikTok share, player v1, embed v2, and mobile video URLs.
   *
   * Разбирает URL видео TikTok (`/@user/video/`, `/player/v1/`, `/embed/v2/`, `m.tiktok.com/v/`).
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
      const segments = url.pathname.split('/').filter(Boolean)

      if (
        hostname !== 'tiktok.com'
        && hostname !== 'www.tiktok.com'
        && hostname !== 'm.tiktok.com'
      ) {
        return undefined
      }

      let videoId = ''

      if (segments[0] === 'player' && segments[1] === 'v1' && segments[2]) {
        videoId = segments[2]
      } else if (segments[0] === 'embed' && segments[1] === 'v2' && segments[2]) {
        videoId = segments[2]
      } else if (segments[1] === 'video' && segments[2]) {
        videoId = segments[2]
      } else if (hostname === 'm.tiktok.com' && segments[0] === 'v' && segments[1]) {
        videoId = segments[1].replace(/\.html$/i, '')
      }

      if (!REGEXP_TIKTOK_ID.test(videoId)) {
        return undefined
      }

      return {
        provider: 'tiktok',
        videoId,
        sourceUrl: url.toString(),
        mediaType: 'short'
      }
    } catch {
      return undefined
    }
  }

  /**
   * Returns TikTok postMessage control capabilities.
   *
   * Возвращает возможности управления TikTok.
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    return TIKTOK_CAPABILITIES
  }

  /**
   * Builds the TikTok Embed Player v1 URL.
   *
   * Формирует URL вставки TikTok Embed Player v1.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    return VideoEmbed.buildUrl(`${TIKTOK_ORIGIN}/player/v1/${videoId}`, {
      autoplay: this.config.isAutoplay() ? 1 : undefined,
      controls: this.config.isControls() ? 1 : 0,
      loop: this.config.isLoop() ? 1 : undefined,
      music_info: 1,
      description: 1
    })
  }

  /**
   * Returns canonical provider name `'tiktok'`.
   *
   * Возвращает каноническое имя провайдера `'tiktok'`.
   * @returns `'tiktok'`
   */
  getProviderName(): VideoProviderName {
    return 'tiktok'
  }

  /**
   * Returns regions where TikTok is dominant.
   *
   * Возвращает регионы популярности TikTok.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return TIKTOK_REGIONS
  }

  /**
   * Returns TikTok's official oEmbed URL for async thumbnail lookup.
   *
   * Возвращает официальный URL oEmbed TikTok для получения миниатюры.
   * @returns oEmbed URL or undefined / URL oEmbed или undefined
   */
  protected override getOembedUrl(): string | undefined {
    const sourceUrl = this.parsedSource?.sourceUrl
    return sourceUrl
      ? `https://www.tiktok.com/oembed?url=${encodeURIComponent(sourceUrl)}`
      : undefined
  }

  /**
   * Removes window message listener and mounted iframe.
   *
   * Снимает слушатель `message` и удаляет iframe.
   */
  protected destroyPlayer(): void {
    this.pendingPlay = false
    if (this.messageListener && isDomRuntime()) {
      window.removeEventListener('message', this.messageListener)
    }

    this.messageListener = undefined
    this.iframeElement?.remove()
    this.iframeElement = undefined
  }

  /**
   * Exits fullscreen via document API.
   *
   * Выходит из полноэкранного режима.
   */
  protected async executeExitFullscreen(): Promise<void> {
    if (isDomRuntime() && document.fullscreenElement && document.exitFullscreen) {
      await document.exitFullscreen()
    }
  }

  /**
   * Sends `pause` command to TikTok iframe.
   *
   * Отправляет команду `pause` в iframe TikTok.
   */
  protected executePause(): void {
    this.pendingPlay = false
    this.postCommand('pause')
  }

  /**
   * Sends `play` command to TikTok iframe (and queues replay on `onPlayerReady` if not ready yet).
   *
   * Отправляет команду `play` в iframe TikTok (и повторяет при `onPlayerReady`, если плеер ещё загружается).
   */
  protected executePlay(): void {
    if (!this.isReady()) {
      this.pendingPlay = true
    }
    this.postCommand('play')
  }

  /**
   * Requests fullscreen on the TikTok iframe element.
   *
   * Запрашивает полноэкранный режим на элементе iframe TikTok.
   */
  protected async executeRequestFullscreen(): Promise<void> {
    if (this.iframeElement?.requestFullscreen) {
      await this.iframeElement.requestFullscreen()
    }
  }

  /**
   * Sends `seekTo` command to TikTok iframe.
   *
   * Отправляет команду `seekTo` в iframe TikTok.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected executeSeek(seconds: number): void {
    this.postCommand('seekTo', seconds)
  }

  /**
   * Sends `mute` or `unMute` command to TikTok iframe.
   *
   * Отправляет команду `mute` или `unMute` в iframe TikTok.
   * @param muted muted flag / флаг без звука
   */
  protected executeSetMuted(muted: boolean): void {
    this.postCommand(muted ? 'mute' : 'unMute')
  }

  /**
   * Stops playback by pausing and seeking to zero.
   *
   * Останавливает воспроизведение и перематывает в начало.
   */
  protected executeStop(): void {
    this.pendingPlay = false
    this.postCommand('pause')
    this.postCommand('seekTo', 0)
  }

  /**
   * Mounts the TikTok iframe and subscribes to `postMessage` events.
   *
   * Монтирует iframe TikTok и подписывается на события `postMessage`.
   * @param element container element / контейнер DOM
   */
  protected mountPlayer(element: HTMLElement): void {
    if (!isDomRuntime()) {
      return
    }

    const iframeElement = VideoEmbed.createIframeElement(this.getEmbedAttributes())

    if (!iframeElement) {
      return
    }

    this.iframeElement = iframeElement
    element.replaceChildren(iframeElement)

    this.messageListener = (event: MessageEvent): void => {
      this.handleWindowMessage(event)
    }
    window.addEventListener('message', this.messageListener)
  }

  /**
   * Parses a TikTok URL.
   *
   * Разбирает URL TikTok.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoTikTok.parseUrl(source)
  }

  /**
   * Maps TikTok state values to unified player lifecycle statuses.
   *
   * Преобразует значения состояния TikTok в унифицированные статусы.
   * @param value TikTok state value / значение состояния TikTok
   */
  private handleStateChange(value: unknown): void {
    if (value === 1 || value === 'playing') {
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: this.state.getCurrentTime() })
    } else if (value === 2 || value === 'paused') {
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime: this.state.getCurrentTime() })
    } else if (value === 0 || value === 'ended') {
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: this.state.getCurrentTime() })
    } else if (value === 3 || value === 'buffering') {
      this.updateStatus('buffering')
    }
  }

  /**
   * Validates and handles incoming `postMessage` events strictly from this TikTok iframe.
   *
   * Проверяет и обрабатывает входящие события `postMessage` строго от данного iframe TikTok.
   * @param event window message event / событие `message`
   */
  private handleWindowMessage(event: MessageEvent): void {
    if (
      this.destroyed
      || event.origin !== TIKTOK_ORIGIN
      || event.source !== this.iframeElement?.contentWindow
      || !isObjectNotArray(event.data)
    ) {
      return
    }

    const data = event.data as Record<string, unknown>

    if (data['x-tiktok-player'] !== true) {
      return
    }

    const type = data.type
    const value = data.value

    if (type === 'onPlayerReady') {
      if (this.config.isMuted()) {
        this.postCommand('mute')
      }
      const shouldPlay = this.pendingPlay || this.config.isAutoplay()
      this.pendingPlay = false
      this.markReady()
      if (shouldPlay) {
        this.postCommand('play')
      }
    } else if (type === 'onStateChange') {
      this.handleStateChange(value)
    } else if (type === 'onCurrentTime' && isObjectNotArray(value)) {
      const timePayload = value as Record<string, unknown>
      const currentTime = typeof timePayload.currentTime === 'number' && Number.isFinite(timePayload.currentTime) ? timePayload.currentTime : this.state.getCurrentTime()
      const duration = typeof timePayload.duration === 'number' && Number.isFinite(timePayload.duration) ? timePayload.duration : undefined
      this.updateTime(currentTime, duration)
    } else if (type === 'onMute' && typeof value === 'boolean') {
      this.updateVolume(this.state.getVolume(), value)
    } else if (type === 'onError') {
      this.reportError('tiktokError', 'TikTok player error.', value)
    }
  }

  /**
   * Sends a structured command to the TikTok embed iframe via `postMessage`.
   *
   * Отправляет структурированную команду в iframe TikTok через `postMessage`.
   * @param type command name / имя команды
   * @param value optional command payload / опциональное значение команды
   */
  private postCommand(type: string, value?: number | string | boolean): void {
    const contentWindow = this.iframeElement?.contentWindow

    if (!contentWindow) {
      return
    }

    const payload: Record<string, unknown> = {
      type,
      'x-tiktok-player': true
    }

    if (value !== undefined) {
      payload.value = value
    }

    contentWindow.postMessage(payload, TIKTOK_ORIGIN)
  }
}
