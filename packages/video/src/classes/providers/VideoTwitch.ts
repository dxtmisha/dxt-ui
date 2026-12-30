import { ErrorCenterThrow, isDomRuntime } from '@dxtmisha/functional-basic'
import { parseVideoTime } from '../../functions/parseVideoTime'
import type { TwitchPlayerInstance, TwitchWindow } from '../../types/videoSdkTypes'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VIDEO_EMBED_ONLY_CAPABILITIES, VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoScriptLoader } from '../Video/VideoScriptLoader'

/** Twitch embed JS API URL / URL скрипта Twitch Player SDK */
const TWITCH_SCRIPT_URL = 'https://player.twitch.tv/js/embed/v1.js'

/** Regions where Twitch is popular / Регионы популярности Twitch */
const TWITCH_REGIONS: readonly VideoRegion[] = ['global', 'america', 'europe']

/** Reserved non-channel first path segments on twitch.tv / Зарезервированные пути twitch.tv */
const RESERVED_PATHS = /* #__PURE__ */ new Set([
  'directory',
  'downloads',
  'jobs',
  'p',
  'payments',
  'search',
  'settings',
  'subscriptions',
  'turbo',
  'videos',
  'wallet'
])

/** Numeric Twitch VOD ID pattern / Шаблон числового ID VOD Twitch */
const REGEXP_TWITCH_VOD_ID = /^\d+$/

/** Twitch channel slug pattern / Шаблон имени канала Twitch */
const REGEXP_TWITCH_CHANNEL = /^[A-Za-z0-9_]{3,25}$/

/** Twitch clip slug pattern / Шаблон слага клипа Twitch */
const REGEXP_TWITCH_CLIP = /^[A-Za-z0-9_-]+$/

/** Twitch VOD capabilities / Возможности управления Twitch VOD */
const TWITCH_VOD_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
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
  hideControls: true
})

/** Twitch live channel capabilities (no seeking) / Возможности управления прямым эфиром Twitch */
const TWITCH_LIVE_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
  control: true,
  play: true,
  pause: true,
  stop: true,
  seek: false,
  volume: true,
  mute: true,
  playbackRate: false,
  loop: false,
  fullscreen: true,
  pictureInPicture: false,
  hideControls: true
})

/**
 * Twitch video controller supporting VODs, live channels (via Twitch Player JS API),
 * and clips (standard embed-only fallback where `isControl()` returns `false`).
 *
 * Контроллер Twitch с поддержкой VOD, прямых трансляций (через Twitch Player JS API)
 * и клипов (стандартный режим вставки, `isControl() === false`).
 */
export class VideoTwitch extends VideoAbstract {
  /** Active Twitch SDK player instance / Активный экземпляр `Twitch.Player` */
  protected player?: TwitchPlayerInstance

  /** Container element hosting Twitch player / Контейнер плеера Twitch */
  protected playerContainer?: HTMLElement

  /** Fallback iframe element for clips / Резервный iframe для клипов */
  protected iframeElement?: HTMLIFrameElement

  /** Deferred play request queued before Twitch `READY` fires / Отложенный запрос запуска до `READY` */
  protected pendingPlay: boolean = false

  /** Registered SDK event listeners for cleanup / Зарегистрированные слушатели событий SDK */
  private readonly handlers: Array<{ eventName: string, callback: () => void }> = []

  /**
   * Checks whether the source URL belongs to Twitch.
   *
   * Проверяет, принадлежит ли URL Twitch.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses Twitch VOD, clip, and live channel URLs.
   *
   * Разбирает URL VOD, клипов и прямых каналов Twitch.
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

      if (hostname === 'clips.twitch.tv' && segments[0] && REGEXP_TWITCH_CLIP.test(segments[0])) {
        return {
          provider: 'twitch',
          videoId: segments[0],
          clip: segments[0],
          sourceUrl: url.toString(),
          mediaType: 'clip'
        }
      }

      if (hostname !== 'twitch.tv' && hostname !== 'www.twitch.tv' && hostname !== 'm.twitch.tv') {
        return undefined
      }

      if (segments[0] === 'videos' && segments[1] && REGEXP_TWITCH_VOD_ID.test(segments[1])) {
        return {
          provider: 'twitch',
          videoId: segments[1],
          sourceUrl: url.toString(),
          startTime: parseVideoTime(url.searchParams.get('t')),
          mediaType: 'video'
        }
      }

      if (
        segments[1] === 'clip'
        && segments[0]
        && segments[2]
        && REGEXP_TWITCH_CHANNEL.test(segments[0])
        && REGEXP_TWITCH_CLIP.test(segments[2])
      ) {
        return {
          provider: 'twitch',
          videoId: segments[2],
          channel: segments[0],
          clip: segments[2],
          sourceUrl: url.toString(),
          mediaType: 'clip'
        }
      }

      const firstSegment = segments[0]?.toLowerCase() ?? ''

      if (
        segments.length === 1
        && REGEXP_TWITCH_CHANNEL.test(firstSegment)
        && !RESERVED_PATHS.has(firstSegment)
      ) {
        return {
          provider: 'twitch',
          videoId: segments[0],
          channel: segments[0],
          sourceUrl: url.toString(),
          mediaType: 'live'
        }
      }

      return undefined
    } catch {
      return undefined
    }
  }

  /**
   * Returns capabilities based on media type (`clip` is embed-only, `live` omits seek, `video` enables full SDK control).
   *
   * Возвращает возможности в зависимости от типа медиа (`clip` — только вставка, `live` — без перемотки).
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    if (this.parsedSource?.mediaType === 'clip') {
      return VIDEO_EMBED_ONLY_CAPABILITIES
    }

    if (this.parsedSource?.mediaType === 'live') {
      return TWITCH_LIVE_CAPABILITIES
    }

    return TWITCH_VOD_CAPABILITIES
  }

  /**
   * Builds the Twitch embed URL for VODs, live channels, or clips.
   *
   * Формирует URL вставки Twitch для VOD, канала или клипа.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    if (!this.parsedSource) {
      return ''
    }

    const twitchOptions = this.config.getProviderOptions()?.twitch
    const parents = this.getParentHosts()
    const baseQuery: Record<string, string | number | boolean | undefined> = {
      autoplay: this.config.isAutoplay(),
      muted: this.config.isMuted(),
      ...twitchOptions?.query
    }

    if (this.parsedSource.mediaType === 'clip' && this.parsedSource.clip) {
      const url = new URL('https://clips.twitch.tv/embed')
      url.searchParams.set('clip', this.parsedSource.clip)
      for (const host of parents) {
        url.searchParams.append('parent', host)
      }
      if (this.config.isAutoplay()) {
        url.searchParams.set('autoplay', 'true')
      }
      if (twitchOptions?.query) {
        for (const [key, value] of Object.entries(twitchOptions.query)) {
          if (value !== undefined && key !== 'clip' && key !== 'parent') {
            url.searchParams.set(key, String(value))
          }
        }
      }
      return url.toString()
    }

    const url = new URL('https://player.twitch.tv/')
    if (this.parsedSource.mediaType === 'live' && this.parsedSource.channel) {
      url.searchParams.set('channel', this.parsedSource.channel)
    } else {
      url.searchParams.set('video', this.parsedSource.videoId)
    }

    for (const host of parents) {
      url.searchParams.append('parent', host)
    }

    for (const [key, value] of Object.entries(baseQuery)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value))
      }
    }

    return url.toString()
  }

  /**
   * Returns canonical provider name `'twitch'`.
   *
   * Возвращает каноническое имя провайдера `'twitch'`.
   * @returns `'twitch'`
   */
  getProviderName(): VideoProviderName {
    return 'twitch'
  }

  /**
   * Returns regions where Twitch is popular.
   *
   * Возвращает регионы популярности Twitch.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return TWITCH_REGIONS
  }

  /**
   * Stops polling, removes listeners, and removes Twitch player DOM nodes.
   *
   * Останавливает опрос времени, снимает слушатели и удаляет DOM-узлы Twitch.
   */
  protected destroyPlayer(): void {
    this.pendingPlay = false
    this.stopTimePolling()

    if (this.player) {
      for (const entry of this.handlers) {
        this.player.removeEventListener?.(entry.eventName, entry.callback)
      }
      this.handlers.length = 0
      this.player = undefined
    }

    this.playerContainer?.remove()
    this.playerContainer = undefined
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
   * Pauses Twitch playback.
   *
   * Ставит Twitch на паузу.
   */
  protected executePause(): void {
    this.pendingPlay = false
    if (typeof this.player?.pause === 'function') {
      this.player.pause()
    }
  }

  /**
   * Starts Twitch playback, deferring replay on `READY` if player is not ready yet.
   *
   * Запускает воспроизведение Twitch, повторяя запуск при `READY`, если плеер ещё не готов.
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
   * Requests fullscreen on the Twitch container element.
   *
   * Запрашивает полноэкранный режим на контейнере Twitch.
   */
  protected async executeRequestFullscreen(): Promise<void> {
    if (this.playerContainer?.requestFullscreen) {
      await this.playerContainer.requestFullscreen()
    }
  }

  /**
   * Seeks Twitch VOD to specified seconds.
   *
   * Перематывает Twitch VOD на указанную секунду.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected executeSeek(seconds: number): void {
    this.player?.seek(seconds)
  }

  /**
   * Sets Twitch mute state.
   *
   * Устанавливает беззвучный режим Twitch.
   * @param muted muted flag / флаг без звука
   */
  protected executeSetMuted(muted: boolean): void {
    this.player?.setMuted(muted)
  }

  /**
   * Sets Twitch volume in `[0, 1]`.
   *
   * Устанавливает громкость Twitch.
   * @param volume normalized volume / нормализованная громкость
   */
  protected executeSetVolume(volume: number): void {
    this.player?.setVolume(volume)
  }

  /**
   * Stops Twitch playback and rewinds VOD to start.
   *
   * Останавливает Twitch и сбрасывает VOD в начало.
   */
  protected executeStop(): void {
    this.pendingPlay = false
    if (typeof this.player?.pause === 'function') {
      this.player.pause()
    }
    if (this.hasCapability('seek') && typeof this.player?.seek === 'function') {
      this.player.seek(0)
    }
    this.stopTimePolling()
  }

  /**
   * Syncs state from Twitch player.
   *
   * Синхронизирует состояние с плеером Twitch.
   */
  protected executeSyncState(): void {
    if (!this.player) {
      return
    }

    this.updateTime(this.player.getCurrentTime(), this.player.getDuration())
    this.updateVolume(this.player.getVolume(), this.player.getMuted())
  }

  /**
   * Mounts Twitch Player JS SDK for VOD/live or standard iframe for clips.
   *
   * Монтирует Twitch Player JS SDK для VOD/эфиров или стандартный iframe для клипов.
   * @param element container element / контейнер DOM
   * @param revision mount revision / ревизия монтирования
   */
  protected async mountPlayer(element: HTMLElement, revision: number): Promise<void> {
    if (!isDomRuntime() || !this.parsedSource) {
      return
    }

    if (this.parsedSource.mediaType === 'clip') {
      const iframeElement = VideoEmbed.createIframeElement(this.getEmbedAttributes())
      if (iframeElement) {
        this.iframeElement = iframeElement
        element.replaceChildren(iframeElement)
        this.markReady()
      }
      return
    }

    const twitchWindow = window as TwitchWindow
    await VideoScriptLoader.load(TWITCH_SCRIPT_URL, {
      checkReady: () => Boolean(twitchWindow.Twitch?.Player)
    })

    if (revision !== this.revision || this.destroyed) {
      return
    }

    if (!twitchWindow.Twitch?.Player) {
      ErrorCenterThrow.on({
        group: 'video',
        code: 'sdkUnavailable',
        message: 'Twitch SDK failed to expose Twitch.Player.'
      })
    }

    const container = document.createElement('div')
    container.style.width = '100%'
    container.style.height = '100%'
    element.replaceChildren(container)
    this.playerContainer = container

    const embedOptions = this.config.getEmbed()
    const startTime = this.config.getStartTime() ?? this.parsedSource.startTime
    const player = new twitchWindow.Twitch.Player(container, {
      width: embedOptions?.width ?? '100%',
      height: embedOptions?.height ?? '100%',
      video: this.parsedSource.mediaType === 'video' ? this.parsedSource.videoId : undefined,
      channel: this.parsedSource.mediaType === 'live' ? this.parsedSource.channel : undefined,
      parent: this.getParentHosts(),
      autoplay: this.config.isAutoplay(),
      muted: this.config.isMuted(),
      controls: this.config.isControls(),
      time: startTime !== undefined && startTime > 0 ? `${Math.floor(startTime)}s` : undefined
    })

    this.player = player
    this.bindPlayerEvents(player, twitchWindow)
  }

  /**
   * Parses a Twitch URL.
   *
   * Разбирает URL Twitch.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoTwitch.parseUrl(source)
  }

  /**
   * Resolves required Twitch `parent` hostnames.
   *
   * Возвращает список обязательных родительских доменов `parent` для Twitch.
   * @returns list of hostnames / список доменов
   */
  private getParentHosts(): string[] {
    const configured = this.config.getProviderOptions()?.twitch?.parent

    if (configured && configured.length > 0) {
      return configured
    }

    if (isDomRuntime() && window.location.hostname) {
      return [window.location.hostname]
    }

    return ['localhost']
  }

  /**
   * Binds Twitch SDK events.
   *
   * Привязывает события Twitch SDK.
   * @param player Twitch player instance / экземпляр плеера Twitch
   * @param twitchWindow augmented window / окно браузера
   */
  private bindPlayerEvents(player: TwitchPlayerInstance, twitchWindow: TwitchWindow): void {
    const PlayerClass = twitchWindow.Twitch?.Player
    const readyEvent = PlayerClass?.READY ?? 'ready'
    const playEvent = PlayerClass?.PLAY ?? 'play'
    const pauseEvent = PlayerClass?.PAUSE ?? 'pause'
    const endedEvent = PlayerClass?.ENDED ?? 'ended'
    const seekEvent = PlayerClass?.SEEK ?? 'seek'

    const addListener = (eventName: string, callback: () => void): void => {
      const wrapped = (): void => {
        if (this.destroyed || this.player !== player) {
          return
        }

        callback()
      }
      this.handlers.push({ eventName, callback: wrapped })
      player.addEventListener(eventName, wrapped)
    }

    addListener(readyEvent, () => {
      player.setVolume(this.config.getVolume())
      player.setMuted(this.config.isMuted())
      this.executeSyncState()
      const shouldPlay = this.pendingPlay
      this.pendingPlay = false
      this.markReady()
      if (shouldPlay && typeof player.play === 'function') {
        player.play()
      }
    })

    addListener(playEvent, () => {
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: player.getCurrentTime() })
      this.startTimePolling(() => this.executeSyncState())
    })

    addListener(pauseEvent, () => {
      this.stopTimePolling()
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime: player.getCurrentTime() })
    })

    addListener(endedEvent, () => {
      this.stopTimePolling()
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: player.getCurrentTime() })
    })

    addListener(seekEvent, () => {
      const currentTime = player.getCurrentTime()
      this.state.setCurrentTime(currentTime)
      this.events.emit('seeked', { currentTime })
    })
  }
}
