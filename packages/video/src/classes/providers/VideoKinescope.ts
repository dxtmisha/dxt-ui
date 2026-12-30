import { ErrorCenterThrow, getElementId, isDomRuntime } from '@dxtmisha/functional-basic'
import type {
  KinescopeEventCallback,
  KinescopePlayerInstance,
  KinescopeWindow
} from '../../types/videoSdkTypes'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoScriptLoader } from '../Video/VideoScriptLoader'

/** Kinescope IFrame Player API script URL / URL скрипта Kinescope Iframe Player API */
const KINESCOPE_SCRIPT_URL = 'https://player.kinescope.io/latest/iframe.player.js'

/** Regions where Kinescope is popular / Регионы популярности Kinescope */
const KINESCOPE_REGIONS: readonly VideoRegion[] = ['russia', 'europe']

/** Kinescope video ID matcher / Шаблон идентификатора видео Kinescope */
const REGEXP_KINESCOPE_ID = /^[A-Za-z0-9_-]{6,64}$/

/** Kinescope IFrame Player API ready timeout in ms / Таймаут ожидания готовности Kinescope API в мс */
const KINESCOPE_API_READY_TIMEOUT_MS = 10000

/** Kinescope IFrame Player API capabilities / Возможности управления Kinescope */
const KINESCOPE_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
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
  pictureInPicture: true,
  hideControls: true
})

/**
 * Kinescope video controller backed by the official Kinescope IFrame Player API.
 *
 * Контроллер Kinescope на базе официального Kinescope IFrame Player API.
 */
export class VideoKinescope extends VideoAbstract {
  /** Active Kinescope player instance / Активный экземпляр `KinescopePlayer` */
  protected player?: KinescopePlayerInstance

  /** Container element hosting Kinescope iframe / Контейнер для плеера Kinescope */
  protected playerContainer?: HTMLDivElement

  /** Registered SDK event handlers for cleanup / Зарегистрированные обработчики событий */
  private readonly handlers: Array<{ eventName: string, callback: KinescopeEventCallback }> = []

  /**
   * Checks whether the source URL belongs to Kinescope.
   *
   * Проверяет, принадлежит ли URL Kinescope.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `kinescope.io/{id}`, `/embed/{id}`, and `/watch/{id}` URLs.
   *
   * Разбирает URL Kinescope.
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

      if (hostname !== 'kinescope.io' && hostname !== 'www.kinescope.io') {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)
      let videoId = ''

      if ((segments[0] === 'embed' || segments[0] === 'watch') && segments[1]) {
        videoId = segments[1]
      } else if (segments[0]) {
        videoId = segments[0]
      }

      if (!REGEXP_KINESCOPE_ID.test(videoId)) {
        return undefined
      }

      return {
        provider: 'kinescope',
        videoId,
        sourceUrl: url.toString(),
        mediaType: 'video'
      }
    } catch {
      return undefined
    }
  }

  /**
   * Returns Kinescope control capabilities.
   *
   * Возвращает возможности управления Kinescope.
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    return KINESCOPE_CAPABILITIES
  }

  /**
   * Builds the Kinescope embed URL.
   *
   * Формирует URL вставки Kinescope.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    return VideoEmbed.buildUrl(`https://kinescope.io/embed/${videoId}`, {
      autoplay: this.config.isAutoplay() ? 1 : undefined,
      muted: this.config.isMuted() ? 1 : undefined,
      loop: this.config.isLoop() ? 1 : undefined,
      controls: this.config.isControls() ? undefined : 0
    })
  }

  /**
   * Returns canonical provider name `'kinescope'`.
   *
   * Возвращает каноническое имя провайдера `'kinescope'`.
   * @returns `'kinescope'`
   */
  getProviderName(): VideoProviderName {
    return 'kinescope'
  }

  /**
   * Returns regions where Kinescope is popular.
   *
   * Возвращает регионы популярности Kinescope.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return KINESCOPE_REGIONS
  }

  /**
   * Returns Kinescope's official oEmbed URL for async thumbnail lookup.
   *
   * Возвращает официальный URL oEmbed Kinescope для получения миниатюры.
   * @returns oEmbed URL or undefined / URL oEmbed или undefined
   */
  protected override getOembedUrl(): string | undefined {
    const sourceUrl = this.parsedSource?.sourceUrl
    return sourceUrl
      ? `https://kinescope.io/oembed?url=${encodeURIComponent(sourceUrl)}`
      : undefined
  }

  /**
   * Unbinds events and destroys the Kinescope player instance.
   *
   * Отписывает события и уничтожает плеер Kinescope.
   */
  protected async destroyPlayer(): Promise<void> {
    const activePlayer = this.player
    const handlersToRemove = [...this.handlers]
    this.player = undefined
    this.handlers.length = 0

    try {
      if (activePlayer) {
        for (const entry of handlersToRemove) {
          activePlayer.off(entry.eventName, entry.callback)
        }

        await activePlayer.destroy()
      }
    } finally {
      this.playerContainer?.remove()
      this.playerContainer = undefined
    }
  }

  /**
   * Exits fullscreen via Kinescope SDK.
   *
   * Выходит из полноэкранного режима через Kinescope SDK.
   */
  protected async executeExitFullscreen(): Promise<void> {
    await this.player?.setFullscreen(false)
  }

  /**
   * Exits Picture-in-Picture via Kinescope SDK.
   *
   * Выключает Picture-in-Picture через Kinescope SDK.
   */
  protected async executeExitPictureInPicture(): Promise<void> {
    await this.player?.disablePictureInPicture?.()
  }

  /**
   * Pauses Kinescope playback.
   *
   * Ставит Kinescope на паузу.
   */
  protected async executePause(): Promise<void> {
    await this.player?.pause()
  }

  /**
   * Starts Kinescope playback.
   *
   * Запускает воспроизведение Kinescope.
   */
  protected async executePlay(): Promise<void> {
    await this.player?.play()
  }

  /**
   * Enters fullscreen via Kinescope SDK.
   *
   * Запрашивает полноэкранный режим через Kinescope SDK.
   */
  protected async executeRequestFullscreen(): Promise<void> {
    await this.player?.setFullscreen(true)
  }

  /**
   * Enters Picture-in-Picture via Kinescope SDK.
   *
   * Включает Picture-in-Picture через Kinescope SDK.
   */
  protected async executeRequestPictureInPicture(): Promise<void> {
    await this.player?.enablePictureInPicture?.()
  }

  /**
   * Seeks Kinescope playback to specified seconds.
   *
   * Перематывает Kinescope на указанную секунду.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected async executeSeek(seconds: number): Promise<void> {
    await this.player?.seekTo(seconds)
  }

  /**
   * Sets Kinescope loop flag when supported by SDK.
   *
   * Устанавливает повтор Kinescope.
   * @param loop loop flag / флаг повтора
   */
  protected async executeSetLoop(loop: boolean): Promise<void> {
    await this.player?.setLoop?.(loop)
  }

  /**
   * Sets Kinescope mute state.
   *
   * Устанавливает беззвучный режим Kinescope.
   * @param muted muted flag / флаг без звука
   */
  protected async executeSetMuted(muted: boolean): Promise<void> {
    if (muted) {
      await this.player?.mute()
    } else {
      await this.player?.unmute()
    }
  }

  /**
   * Sets Kinescope playback rate when supported by SDK.
   *
   * Устанавливает скорость воспроизведения Kinescope.
   * @param rate playback rate / скорость воспроизведения
   */
  protected async executeSetPlaybackRate(rate: number): Promise<void> {
    await this.player?.setPlaybackRate?.(rate)
  }

  /**
   * Sets Kinescope volume in `[0, 1]`.
   *
   * Устанавливает громкость Kinescope.
   * @param volume normalized volume / нормализованная громкость
   */
  protected async executeSetVolume(volume: number): Promise<void> {
    await this.player?.setVolume(volume)
  }

  /**
   * Stops Kinescope playback.
   *
   * Останавливает воспроизведение Kinescope.
   */
  protected async executeStop(): Promise<void> {
    await this.player?.stop()
  }

  /**
   * Reads fresh playback state from Kinescope SDK.
   *
   * Синхронизирует состояние с Kinescope SDK.
   */
  protected async executeSyncState(): Promise<void> {
    const activePlayer = this.player

    if (!activePlayer) {
      return
    }

    const [currentTime, duration, volume, muted] = await Promise.all([
      activePlayer.getCurrentTime(),
      activePlayer.getDuration(),
      activePlayer.getVolume(),
      activePlayer.isMuted()
    ])

    if (this.destroyed || this.player !== activePlayer) {
      return
    }

    this.updateTime(currentTime, duration)
    this.updateVolume(volume, muted)

    if (activePlayer.getPlaybackRate) {
      const playbackRate = await activePlayer.getPlaybackRate()
      if (this.destroyed || this.player !== activePlayer) {
        return
      }
      this.updatePlaybackRate(playbackRate)
    }
  }

  /**
   * Loads Kinescope IFrame Player API and initializes the player instance.
   *
   * Загружает Kinescope IFrame Player API и создаёт экземпляр плеера.
   * @param element container element / контейнер DOM
   * @param revision mount revision / ревизия монтирования
   */
  protected async mountPlayer(element: HTMLElement, revision: number): Promise<void> {
    if (!isDomRuntime()) {
      return
    }

    await this.ensureKinescopeApi()

    if (revision !== this.revision || this.destroyed) {
      return
    }

    const kinescopeWindow = window as KinescopeWindow
    const factory = kinescopeWindow.Kinescope?.IframePlayer

    if (!factory?.create) {
      ErrorCenterThrow.on({
        group: 'video',
        code: 'sdkUnavailable',
        message: 'Kinescope SDK failed to expose Kinescope.IframePlayer.'
      })
    }

    const container = document.createElement('div')
    element.replaceChildren(container)
    const containerId = getElementId(container)
    const embedOptions = this.config.getEmbed()

    const player = await factory.create(containerId, {
      url: this.getEmbedUrl(),
      size: {
        width: embedOptions?.width ?? '100%',
        height: embedOptions?.height ?? '100%'
      },
      behaviour: {
        autoPlay: this.config.isAutoplay(),
        muted: this.config.isMuted(),
        loop: this.config.isLoop(),
        playsInline: this.config.isPlaysInline()
      },
      ui: {
        controls: this.config.isControls()
      }
    })

    if (revision !== this.revision || this.destroyed) {
      await player.destroy()
      container.remove()
      return
    }

    this.playerContainer = container
    this.player = player
    this.bindPlayerEvents(player)
    await this.executeSyncState()

    if (revision !== this.revision || this.destroyed) {
      return
    }

    this.markReady()
  }

  /**
   * Parses a Kinescope URL.
   *
   * Разбирает URL Kinescope.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoKinescope.parseUrl(source)
  }

  /**
   * Binds Kinescope player events.
   *
   * Привязывает события плеера Kinescope.
   * @param player Kinescope player instance / экземпляр плеера Kinescope
   */
  private bindPlayerEvents(player: KinescopePlayerInstance): void {
    const bind = (eventName: string, callback: KinescopeEventCallback): void => {
      const wrapped: KinescopeEventCallback = (event) => {
        if (this.destroyed || this.player !== player) {
          return
        }

        callback(event)
      }
      this.handlers.push({ eventName, callback: wrapped })
      player.on(eventName, wrapped)
    }

    bind('play', (event) => {
      const currentTime = typeof event.data?.currentTime === 'number' && Number.isFinite(event.data.currentTime) ? event.data.currentTime : this.state.getCurrentTime()
      this.updateStatus('playing')
      this.events.emit('play', { currentTime })
    })

    bind('pause', (event) => {
      const currentTime = typeof event.data?.currentTime === 'number' && Number.isFinite(event.data.currentTime) ? event.data.currentTime : this.state.getCurrentTime()
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime })
    })

    bind('ended', () => {
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: this.state.getCurrentTime() })
    })

    bind('timeupdate', (event) => {
      const currentTime = typeof event.data?.currentTime === 'number' && Number.isFinite(event.data.currentTime) ? event.data.currentTime : this.state.getCurrentTime()
      const duration = typeof event.data?.duration === 'number' && Number.isFinite(event.data.duration) ? event.data.duration : undefined
      this.updateTime(currentTime, duration)
    })

    bind('volumechange', (event) => {
      const volume = typeof event.data?.volume === 'number' && Number.isFinite(event.data.volume) ? event.data.volume : this.state.getVolume()
      const muted = typeof event.data?.muted === 'boolean' ? event.data.muted : this.state.isMuted()
      this.updateVolume(volume, muted)
    })

    bind('playbackratechange', (event) => {
      if (typeof event.data?.playbackRate === 'number' && Number.isFinite(event.data.playbackRate)) {
        this.updatePlaybackRate(event.data.playbackRate)
      }
    })

    bind('error', (event) => {
      this.reportError('kinescopeError', 'Kinescope player error.', event.data)
    })
  }

  /**
   * Ensures Kinescope API factory is loaded, preserving any pre-existing ready callback.
   *
   * Загружает Kinescope API, сохраняя предыдущий обработчик `onKinescopeIframeAPIReady`.
   */
  private async ensureKinescopeApi(): Promise<void> {
    const kinescopeWindow = window as KinescopeWindow

    if (kinescopeWindow.Kinescope?.IframePlayer) {
      return
    }

    const previousHandler = kinescopeWindow.onKinescopeIframeAPIReady
    let timeoutId: ReturnType<typeof setTimeout> | undefined
    let resolveReady: (() => void) | undefined

    const readyPromise = new Promise<void>((resolve) => {
      resolveReady = resolve
    })

    const cleanup = (): void => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId)
        timeoutId = undefined
      }

      if (kinescopeWindow.onKinescopeIframeAPIReady === readyHandler) {
        kinescopeWindow.onKinescopeIframeAPIReady = previousHandler
      }
    }

    const readyHandler = (): void => {
      cleanup()
      previousHandler?.()
      resolveReady?.()
    }

    kinescopeWindow.onKinescopeIframeAPIReady = readyHandler

    try {
      await VideoScriptLoader.load(KINESCOPE_SCRIPT_URL, {
        checkReady: () => Boolean(kinescopeWindow.Kinescope?.IframePlayer)
      })
    } catch (error) {
      cleanup()
      throw error
    }

    if (kinescopeWindow.Kinescope?.IframePlayer) {
      cleanup()
      return
    }

    timeoutId = setTimeout(() => {
      cleanup()
      resolveReady?.()
    }, KINESCOPE_API_READY_TIMEOUT_MS)

    await readyPromise
  }
}
