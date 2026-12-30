import { ErrorCenterThrow, isDomRuntime, isObjectNotArray } from '@dxtmisha/functional-basic'
import type { PlayerJsCallback, PlayerJsInstance, PlayerJsWindow } from '../../types/videoSdkTypes'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoScriptLoader } from '../Video/VideoScriptLoader'

/** Bunny Stream Player.js script URL / URL скрипта Bunny Stream Player.js */
const BUNNY_PLAYERJS_SCRIPT_URL = 'https://assets.mediadelivery.net/playerjs/playerjs-latest.min.js'

/** Regions where Bunny Stream is popular / Регионы популярности Bunny Stream */
const BUNNY_REGIONS: readonly VideoRegion[] = ['global', 'europe', 'vietnam']

/** Supported Bunny Stream embed hosts / Поддерживаемые домены Bunny Stream */
const BUNNY_HOSTS = /* #__PURE__ */ new Set([
  'iframe.mediadelivery.net',
  'player.mediadelivery.net'
])

/** Numeric Bunny Stream library ID pattern / Шаблон числового ID библиотеки Bunny Stream */
const REGEXP_BUNNY_LIBRARY_ID = /^\d+$/

/** Bunny Stream video ID pattern / Шаблон идентификатора видео Bunny Stream */
const REGEXP_BUNNY_VIDEO_ID = /^[A-Za-z0-9-]+$/

/** Bunny Stream Player.js capabilities / Возможности управления Bunny Stream */
const BUNNY_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
  control: true,
  play: true,
  pause: true,
  stop: true,
  seek: true,
  volume: true,
  mute: true,
  playbackRate: false,
  loop: true,
  fullscreen: true,
  pictureInPicture: false,
  hideControls: false
})

/**
 * Bunny Stream video controller backed by the Player.js SDK (`playerjs-latest.min.js`).
 *
 * Контроллер видео Bunny Stream на базе Player.js SDK.
 */
export class VideoBunnyStream extends VideoAbstract {
  /** Mounted iframe element / Смонтированный iframe */
  protected iframeElement?: HTMLIFrameElement

  /** Active Player.js instance / Активный экземпляр `playerjs.Player` */
  protected player?: PlayerJsInstance

  /** Deferred play request queued before Bunny Stream `ready` fires / Отложенный запрос запуска до `ready` */
  protected pendingPlay: boolean = false

  /** Registered Player.js event handlers for cleanup / Зарегистрированные обработчики Player.js */
  private readonly handlers: Array<{ eventName: string, callback: PlayerJsCallback }> = []

  /**
   * Checks whether the source URL belongs to Bunny Stream.
   *
   * Проверяет, принадлежит ли URL Bunny Stream.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses Bunny Stream embed and play URLs (`/{embed|play}/{libraryId}/{videoId}`).
   *
   * Разбирает URL вставки и воспроизведения Bunny Stream.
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

      if (!BUNNY_HOSTS.has(hostname)) {
        return undefined
      }

      if (
        (segments[0] === 'embed' || segments[0] === 'play')
        && segments[1]
        && segments[2]
        && REGEXP_BUNNY_LIBRARY_ID.test(segments[1])
        && REGEXP_BUNNY_VIDEO_ID.test(segments[2])
      ) {
        return {
          provider: 'bunny-stream',
          libraryId: segments[1],
          videoId: segments[2],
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
   * Returns Bunny Stream control capabilities.
   *
   * Возвращает возможности управления Bunny Stream.
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    return BUNNY_CAPABILITIES
  }

  /**
   * Builds the Bunny Stream iframe embed URL.
   *
   * Формирует URL вставки Bunny Stream.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const libraryId = this.parsedSource?.libraryId
    const videoId = this.getVideoId()

    if (!libraryId || !videoId) {
      return ''
    }

    return VideoEmbed.buildUrl(`https://player.mediadelivery.net/embed/${libraryId}/${videoId}`, {
      autoplay: this.config.isAutoplay() ? 'true' : 'false',
      muted: this.config.isMuted() ? 'true' : 'false',
      loop: this.config.isLoop() ? 'true' : 'false',
      preload: this.config.getPreload()
    })
  }

  /**
   * Returns canonical provider name `'bunny-stream'`.
   *
   * Возвращает каноническое имя провайдера `'bunny-stream'`.
   * @returns `'bunny-stream'`
   */
  getProviderName(): VideoProviderName {
    return 'bunny-stream'
  }

  /**
   * Returns regions where Bunny Stream is popular.
   *
   * Возвращает регионы популярности Bunny Stream.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return BUNNY_REGIONS
  }

  /**
   * Unsubscribes Player.js events, removes iframe, and clears player reference.
   *
   * Отписывает события Player.js, удаляет iframe и очищает ссылку на плеер.
   */
  protected destroyPlayer(): void {
    this.pendingPlay = false
    if (this.player) {
      for (const entry of this.handlers) {
        this.player.off(entry.eventName, entry.callback)
      }
      this.handlers.length = 0
    }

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
    this.pendingPlay = false
    if (typeof this.player?.pause === 'function') {
      this.player.pause()
    }
  }

  /**
   * Starts playback, deferring replay on `ready` if Player.js is not ready yet.
   *
   * Запускает воспроизведение, повторяя вызов при `ready`, если Player.js ещё не готов.
   */
  protected executePlay(): void {
    if (!this.isReady()) {
      this.pendingPlay = true
    }
    if (typeof this.player?.play === 'function') {
      this.player.play()
    }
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
    this.player?.setCurrentTime(seconds)
  }

  /**
   * Sets loop flag.
   *
   * Устанавливает флаг повтора.
   * @param loop loop flag / флаг повтора
   */
  protected executeSetLoop(loop: boolean): void {
    this.player?.setLoop(loop)
  }

  /**
   * Sets mute state.
   *
   * Устанавливает беззвучный режим.
   * @param muted muted flag / флаг без звука
   */
  protected executeSetMuted(muted: boolean): void {
    if (muted) {
      this.player?.mute()
    } else {
      this.player?.unmute()
    }
  }

  /**
   * Sets volume converting normalized `[0, 1]` to Player.js `[0, 100]`.
   *
   * Устанавливает громкость (`[0, 1]` -> `[0, 100]`).
   * @param volume normalized volume / нормализованная громкость
   */
  protected executeSetVolume(volume: number): void {
    this.player?.setVolume(Math.round(volume * 100))
  }

  /**
   * Stops playback and rewinds to start.
   *
   * Останавливает воспроизведение и перематывает в начало.
   */
  protected executeStop(): void {
    this.pendingPlay = false
    if (typeof this.player?.pause === 'function') {
      this.player.pause()
    }
    if (typeof this.player?.setCurrentTime === 'function') {
      this.player.setCurrentTime(0)
    }
  }

  /**
   * Reads fresh state via Player.js callbacks.
   *
   * Считывает состояние через колбэки Player.js.
   */
  protected executeSyncState(): void {
    const activePlayer = this.player
    if (!activePlayer) {
      return
    }

    activePlayer.getCurrentTime((seconds) => {
      if (this.destroyed || this.player !== activePlayer) {
        return
      }
      if (typeof seconds === 'number' && Number.isFinite(seconds)) {
        this.state.setCurrentTime(seconds)
      }
    })
    activePlayer.getDuration((duration) => {
      if (this.destroyed || this.player !== activePlayer) {
        return
      }
      if (typeof duration === 'number' && Number.isFinite(duration)) {
        this.state.setDuration(duration)
      }
    })
    activePlayer.getVolume((volume) => {
      if (this.destroyed || this.player !== activePlayer) {
        return
      }
      if (typeof volume === 'number' && Number.isFinite(volume)) {
        this.updateVolume(volume / 100, this.state.isMuted())
      }
    })
    activePlayer.getMuted((muted) => {
      if (this.destroyed || this.player !== activePlayer) {
        return
      }
      if (typeof muted === 'boolean') {
        this.updateVolume(this.state.getVolume(), muted)
      }
    })
  }

  /**
   * Mounts Bunny Stream iframe and attaches Player.js SDK.
   *
   * Монтирует iframe Bunny Stream и подключает Player.js SDK.
   * @param element container element / контейнер DOM
   * @param revision mount revision / ревизия монтирования
   */
  protected async mountPlayer(element: HTMLElement, revision: number): Promise<void> {
    if (!isDomRuntime()) {
      return
    }

    const playerJsWindow = window as PlayerJsWindow
    await VideoScriptLoader.load(BUNNY_PLAYERJS_SCRIPT_URL, {
      checkReady: () => Boolean(playerJsWindow.playerjs?.Player)
    })

    if (revision !== this.revision || this.destroyed) {
      return
    }

    if (!playerJsWindow.playerjs?.Player) {
      ErrorCenterThrow.on({
        group: 'video',
        code: 'sdkUnavailable',
        message: 'Bunny Stream Player.js SDK failed to expose playerjs.Player.'
      })
    }

    const iframeElement = VideoEmbed.createIframeElement(this.getEmbedAttributes())

    if (!iframeElement) {
      return
    }

    this.iframeElement = iframeElement
    element.replaceChildren(iframeElement)

    const player = new playerJsWindow.playerjs.Player(iframeElement)
    this.player = player
    this.bindPlayerEvents(player)
  }

  /**
   * Parses a Bunny Stream URL.
   *
   * Разбирает URL Bunny Stream.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoBunnyStream.parseUrl(source)
  }

  /**
   * Binds Player.js events and tracks handlers for deterministic teardown.
   *
   * Привязывает события Player.js и сохраняет обработчики для очистки.
   * @param player Player.js instance / экземпляр Player.js
   */
  private bindPlayerEvents(player: PlayerJsInstance): void {
    const bind = (eventName: string, callback: PlayerJsCallback): void => {
      const guardedCallback: PlayerJsCallback = (data) => {
        if (this.destroyed || this.player !== player) {
          return
        }
        callback(data)
      }

      this.handlers.push({ eventName, callback: guardedCallback })
      player.on(eventName, guardedCallback)
    }

    bind('ready', () => {
      player.setVolume(Math.round(this.config.getVolume() * 100))
      if (this.config.isMuted()) {
        player.mute()
      }
      if (this.config.isLoop()) {
        player.setLoop(true)
      }
      this.executeSyncState()
      const shouldPlay = this.pendingPlay
      this.pendingPlay = false
      this.markReady()
      if (shouldPlay && typeof player.play === 'function') {
        player.play()
      }
    })

    bind('play', () => {
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: this.state.getCurrentTime() })
    })

    bind('pause', () => {
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime: this.state.getCurrentTime() })
    })

    bind('ended', () => {
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: this.state.getCurrentTime() })
    })

    bind('timeupdate', (data) => {
      if (isObjectNotArray(data)) {
        const record = data as Record<string, unknown>
        const currentTime = typeof record.seconds === 'number' && Number.isFinite(record.seconds) ? record.seconds : this.state.getCurrentTime()
        const duration = typeof record.duration === 'number' && Number.isFinite(record.duration) ? record.duration : undefined
        this.updateTime(currentTime, duration)
      }
    })

    bind('error', (data) => {
      this.reportError('bunnyStreamError', 'Bunny Stream player error.', data)
    })
  }
}
