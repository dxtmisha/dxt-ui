import { isDomRuntime, isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import { parseVideoTime } from '../../functions/parseVideoTime'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'

/** Rutube embed origin / Origin встроенного плеера Rutube */
const RUTUBE_ORIGIN = 'https://rutube.ru'

/** Regions where Rutube is popular / Регионы популярности Rutube */
const RUTUBE_REGIONS: readonly VideoRegion[] = ['russia']

/** Rutube video ID matcher / Шаблон идентификатора видео Rutube */
const REGEXP_RUTUBE_ID = /^[A-Za-z0-9_-]{6,64}$/

/** Hex color matcher without leading hash / Шаблон HEX-цвета без решётки */
const REGEXP_HEX_COLOR = /^[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/

/** Rutube postMessage control capabilities / Возможности управления Rutube */
const RUTUBE_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
  control: true,
  play: true,
  pause: true,
  stop: true,
  seek: true,
  volume: true,
  mute: true,
  playbackRate: false,
  loop: false,
  fullscreen: true,
  pictureInPicture: false,
  hideControls: false
})

/**
 * Rutube video controller implementing the official iframe `postMessage` API
 * (`player:play`, `player:pause`, `player:stop`, `player:setCurrentTime`, `player:setVolume`, `player:mute`, `player:unMute`)
 * with strict origin and `event.source` isolation.
 *
 * Контроллер Rutube на базе официального `postMessage` API с проверкой `origin` и `event.source`.
 */
export class VideoRutube extends VideoAbstract {
  /** Mounted Rutube iframe element / Смонтированный iframe Rutube */
  protected iframeElement?: HTMLIFrameElement

  /** Deferred play request queued before Rutube `player:ready` fires / Отложенный запрос запуска до `player:ready` */
  protected pendingPlay: boolean = false

  /** Bound window message listener / Привязанный слушатель `window.message` */
  private messageListener?: (event: MessageEvent) => void

  /**
   * Checks whether the source URL belongs to Rutube.
   *
   * Проверяет, принадлежит ли URL Rutube.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses Rutube public, private (with `?p=` token), embed, shorts, and yappy URLs.
   *
   * Разбирает публичные, приватные (`?p=`), embed, shorts и yappy URL Rutube.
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

      if (hostname !== 'rutube.ru' && hostname !== 'www.rutube.ru') {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)
      let videoId = ''
      let mediaType: VideoParsedSource['mediaType'] = 'video'

      if (segments[0] === 'video' && segments[1] === 'private' && segments[2]) {
        videoId = segments[2]
      } else if (segments[0] === 'video' && segments[1]) {
        videoId = segments[1]
      } else if (segments[0] === 'play' && segments[1] === 'embed' && segments[2]) {
        videoId = segments[2]
      } else if ((segments[0] === 'shorts' || segments[0] === 'yappy') && segments[1]) {
        videoId = segments[1]
        mediaType = 'short'
      }

      if (!REGEXP_RUTUBE_ID.test(videoId)) {
        return undefined
      }

      const privateToken = url.searchParams.get('p') ?? undefined
      const startTime = parseVideoTime(url.searchParams.get('t'))

      return {
        provider: 'rutube',
        videoId,
        hash: privateToken,
        sourceUrl: url.toString(),
        startTime,
        mediaType
      }
    } catch {
      return undefined
    }
  }

  /**
   * Returns Rutube postMessage control capabilities.
   *
   * Возвращает возможности управления Rutube.
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    return RUTUBE_CAPABILITIES
  }

  /**
   * Builds the Rutube embed URL preserving private token `p` and optional player settings.
   *
   * Формирует URL вставки Rutube с сохранением приватного токена `p` и настроек плеера.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const rutubeOptions = this.config.getProviderOptions()?.rutube
    const startTime = this.config.getStartTime() ?? this.parsedSource?.startTime
    const rawSkinColor = rutubeOptions?.skinColor?.replace(/^#/, '')
    const skinColor = rawSkinColor && REGEXP_HEX_COLOR.test(rawSkinColor) ? rawSkinColor : undefined
    const rawStopTime = rutubeOptions?.stopTime
    const stopTime = typeof rawStopTime === 'number' && Number.isFinite(rawStopTime) && rawStopTime > 0
      ? Math.floor(rawStopTime)
      : undefined

    return VideoEmbed.buildUrl(`${RUTUBE_ORIGIN}/play/embed/${videoId}`, {
      p: rutubeOptions?.privateToken ?? this.parsedSource?.hash,
      t: startTime !== undefined && startTime > 0 ? Math.floor(startTime) : undefined,
      stopTime,
      skinColor,
      ...rutubeOptions?.query
    })
  }

  /**
   * Returns configured poster or Rutube's official thumbnail redirect URL.
   *
   * Возвращает заданный постер или официальный URL миниатюры Rutube.
   * @returns poster URL or undefined / URL обложки или undefined
   */
  override getPosterUrl(): string | undefined {
    const configured = super.getPosterUrl()
    if (configured) {
      return configured
    }

    const videoId = this.getVideoId()
    return videoId ? `https://rutube.ru/api/video/${videoId}/thumbnail/?redirect=1` : undefined
  }

  /**
   * Returns canonical provider name `'rutube'`.
   *
   * Возвращает каноническое имя провайдера `'rutube'`.
   * @returns `'rutube'`
   */
  getProviderName(): VideoProviderName {
    return 'rutube'
  }

  /**
   * Returns regions where Rutube is popular.
   *
   * Возвращает регионы популярности Rutube.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return RUTUBE_REGIONS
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
   * Sends `player:pause` command to Rutube iframe.
   *
   * Отправляет команду `player:pause`.
   */
  protected executePause(): void {
    this.pendingPlay = false
    this.postCommand('player:pause')
  }

  /**
   * Sends `player:play` command to Rutube iframe (and queues replay on `player:ready` if not ready yet).
   *
   * Отправляет команду `player:play` (и повторяет при `player:ready`, если плеер ещё загружается).
   */
  protected executePlay(): void {
    if (!this.isReady()) {
      this.pendingPlay = true
    }
    this.postCommand('player:play')
  }

  /**
   * Requests fullscreen on Rutube iframe.
   *
   * Запрашивает полноэкранный режим на iframe Rutube.
   */
  protected async executeRequestFullscreen(): Promise<void> {
    if (this.iframeElement?.requestFullscreen) {
      await this.iframeElement.requestFullscreen()
    }
  }

  /**
   * Sends `player:setCurrentTime` command to Rutube iframe.
   *
   * Отправляет команду `player:setCurrentTime`.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected executeSeek(seconds: number): void {
    this.postCommand('player:setCurrentTime', { time: seconds })
  }

  /**
   * Sends `player:mute` or `player:unMute` command to Rutube iframe.
   *
   * Отправляет команду `player:mute` или `player:unMute`.
   * @param muted muted flag / флаг без звука
   */
  protected executeSetMuted(muted: boolean): void {
    this.postCommand(muted ? 'player:mute' : 'player:unMute')
  }

  /**
   * Sends `player:setVolume` command to Rutube iframe.
   *
   * Отправляет команду `player:setVolume`.
   * @param volume normalized volume in `[0, 1]` / громкость в `[0, 1]`
   */
  protected executeSetVolume(volume: number): void {
    this.postCommand('player:setVolume', { volume })
  }

  /**
   * Sends `player:stop` command to Rutube iframe.
   *
   * Отправляет команду `player:stop`.
   */
  protected executeStop(): void {
    this.pendingPlay = false
    this.postCommand('player:stop')
  }

  /**
   * Mounts Rutube iframe and subscribes to `postMessage` events.
   *
   * Монтирует iframe Rutube и подписывается на события `postMessage`.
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
   * Parses a Rutube URL.
   *
   * Разбирает URL Rutube.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoRutube.parseUrl(source)
  }

  /**
   * Maps Rutube state strings to unified player lifecycle statuses.
   *
   * Преобразует строки состояния Rutube в унифицированные статусы.
   * @param stateValue Rutube state string / строка состояния Rutube
   */
  private handleStateChange(stateValue: unknown): void {
    if (stateValue === 'playing') {
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: this.state.getCurrentTime() })
    } else if (stateValue === 'paused') {
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime: this.state.getCurrentTime() })
    } else if (stateValue === 'stopped') {
      this.state.setCurrentTime(0)
      this.updateStatus('paused')
      this.events.emit('stop', { currentTime: 0 })
    } else if (stateValue === 'ended') {
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: this.state.getCurrentTime() })
    }
  }

  /**
   * Validates and handles incoming `postMessage` events strictly from this Rutube iframe.
   *
   * Проверяет и обрабатывает входящие события `postMessage` строго от данного iframe Rutube.
   * @param event window message event / событие `message`
   */
  private handleWindowMessage(event: MessageEvent): void {
    if (
      this.destroyed
      || event.origin !== RUTUBE_ORIGIN
      || event.source !== this.iframeElement?.contentWindow
    ) {
      return
    }

    let message: unknown = event.data

    if (isString(message)) {
      try {
        message = JSON.parse(message) as unknown
      } catch {
        return
      }
    }

    if (!isObjectNotArray(message)) {
      return
    }

    const record = message as Record<string, unknown>
    const type = record.type
    const data = isObjectNotArray(record.data) ? (record.data as Record<string, unknown>) : {}

    if (type === 'player:ready') {
      this.postCommand('player:setVolume', { volume: this.config.getVolume() })
      if (this.config.isMuted()) {
        this.postCommand('player:mute')
      }
      const shouldPlay = this.pendingPlay || this.config.isAutoplay()
      this.pendingPlay = false
      this.markReady()
      if (shouldPlay) {
        this.postCommand('player:play')
      }
    } else if (type === 'player:changeState') {
      this.handleStateChange(data.state)
    } else if (type === 'player:currentTime' || type === 'player:timeUpdate') {
      const currentTime = typeof data.time === 'number' && Number.isFinite(data.time) ? data.time : this.state.getCurrentTime()
      this.updateTime(currentTime)
    } else if (type === 'player:durationChange') {
      if (typeof data.duration === 'number' && Number.isFinite(data.duration)) {
        this.updateTime(this.state.getCurrentTime(), data.duration)
      }
    } else if (type === 'player:volumeChange') {
      const volume = typeof data.volume === 'number' && Number.isFinite(data.volume) ? data.volume : this.state.getVolume()
      const muted = typeof data.muted === 'boolean' ? data.muted : this.state.isMuted()
      this.updateVolume(volume, muted)
    } else if (type === 'player:playComplete') {
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: this.state.getCurrentTime() })
    } else if (type === 'player:buffering') {
      this.updateStatus('buffering')
    } else if (type === 'player:error') {
      this.reportError('rutubeError', 'Rutube player error.', data)
    }
  }

  /**
   * Posts a JSON-serialized command to the Rutube iframe.
   *
   * Отправляет JSON-команду в iframe Rutube.
   * @param type Rutube command type / тип команды Rutube
   * @param data command payload / данные команды
   */
  private postCommand(type: string, data: Record<string, unknown> = {}): void {
    const contentWindow = this.iframeElement?.contentWindow

    if (!contentWindow) {
      return
    }

    contentWindow.postMessage(JSON.stringify({ type, data }), RUTUBE_ORIGIN)
  }
}
