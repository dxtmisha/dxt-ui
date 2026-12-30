import { ErrorCenterThrow, isDomRuntime } from '@dxtmisha/functional-basic'
import type { WistiaEventCallback, WistiaVideoHandle, WistiaWindow } from '../../types/videoSdkTypes'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoScriptLoader } from '../Video/VideoScriptLoader'

/** Wistia embed script URL / URL скрипта Wistia E-v1.js */
const WISTIA_SCRIPT_URL = 'https://fast.wistia.com/assets/external/E-v1.js'

/** Regions where Wistia is popular / Регионы популярности Wistia */
const WISTIA_REGIONS: readonly VideoRegion[] = ['global', 'america', 'europe']

/** Wistia hashed media ID matcher / Шаблон идентификатора медиа Wistia */
const REGEXP_WISTIA_ID = /^[A-Za-z0-9]{8,20}$/

/** Wistia ready queue timeout in ms / Таймаут ожидания инициализации Wistia в мс */
const WISTIA_READY_TIMEOUT_MS = 10000

/** Wistia SDK capabilities / Возможности управления Wistia SDK */
const WISTIA_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
  control: true,
  play: true,
  pause: true,
  stop: true,
  seek: true,
  volume: true,
  mute: true,
  playbackRate: true,
  loop: false,
  fullscreen: true,
  pictureInPicture: false,
  hideControls: true
})

/**
 * Wistia video controller backed by `E-v1.js` and the `window._wq` async initialization queue.
 *
 * Контроллер видео Wistia на базе скрипта `E-v1.js` и очереди инициализации `window._wq`.
 */
export class VideoWistia extends VideoAbstract {
  /** Active Wistia video handle / Активный дескриптор видео Wistia */
  protected player?: WistiaVideoHandle

  /** Async container element for Wistia / Контейнер асинхронной вставки Wistia */
  protected containerElement?: HTMLDivElement

  /** Registered Wistia event handlers for cleanup / Зарегистрированные обработчики событий Wistia */
  private readonly handlers: Array<{ eventName: string, callback: WistiaEventCallback }> = []

  /**
   * Checks whether the source URL belongs to Wistia.
   *
   * Проверяет, принадлежит ли URL Wistia.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses Wistia share, embed, and `wi.st` short URLs.
   *
   * Разбирает URL Wistia и короткие ссылки `wi.st`.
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

      let videoId = ''

      if (hostname === 'wi.st' && segments[0] === 'medias' && segments[1]) {
        videoId = segments[1]
      } else if (hostname === 'fast.wistia.net' && segments[0] === 'embed' && segments[1] === 'iframe' && segments[2]) {
        videoId = segments[2]
      } else if (hostname === 'fast.wistia.com' && segments[0] === 'embed' && segments[1] === 'medias' && segments[2]) {
        videoId = segments[2].replace(/\.jsonp$/i, '')
      } else if (hostname.endsWith('.wistia.com') && segments[0] === 'medias' && segments[1]) {
        videoId = segments[1]
      } else {
        return undefined
      }

      if (!REGEXP_WISTIA_ID.test(videoId)) {
        return undefined
      }

      return {
        provider: 'wistia',
        videoId,
        sourceUrl: url.toString(),
        mediaType: 'video'
      }
    } catch {
      return undefined
    }
  }

  /**
   * Returns Wistia capabilities.
   *
   * Возвращает возможности управления Wistia.
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    return WISTIA_CAPABILITIES
  }

  /**
   * Builds the Wistia iframe embed URL.
   *
   * Формирует URL вставки Wistia.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const controls = this.config.isControls()

    return VideoEmbed.buildUrl(`https://fast.wistia.net/embed/iframe/${videoId}`, {
      autoPlay: this.config.isAutoplay() ? 'true' : undefined,
      muted: this.config.isMuted() ? 'true' : undefined,
      silentAutoPlay: this.config.isAutoplay() && this.config.isMuted() ? 'true' : undefined,
      controlsVisibleOnLoad: controls ? 'true' : 'false',
      playBarControl: controls ? undefined : 'false',
      playButton: controls ? undefined : 'false',
      smallPlayButton: controls ? undefined : 'false',
      volumeControl: controls ? undefined : 'false',
      fullscreenButton: controls ? undefined : 'false',
      settingsControl: controls ? undefined : 'false',
      chromeless: controls ? undefined : 'true'
    })
  }

  /**
   * Returns canonical provider name `'wistia'`.
   *
   * Возвращает каноническое имя провайдера `'wistia'`.
   * @returns `'wistia'`
   */
  getProviderName(): VideoProviderName {
    return 'wistia'
  }

  /**
   * Returns regions where Wistia is popular.
   *
   * Возвращает регионы популярности Wistia.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return WISTIA_REGIONS
  }

  /**
   * Returns Wistia's official oEmbed URL for async thumbnail lookup.
   *
   * Возвращает официальный URL oEmbed Wistia для получения миниатюры.
   * @returns oEmbed URL or undefined / URL oEmbed или undefined
   */
  protected override getOembedUrl(): string | undefined {
    const sourceUrl = this.parsedSource?.sourceUrl
    return sourceUrl
      ? `https://fast.wistia.com/oembed?url=${encodeURIComponent(sourceUrl)}`
      : undefined
  }

  /**
   * Unbinds events and removes the Wistia player handle and container element.
   *
   * Отписывает события, удаляет экземпляр Wistia и контейнер.
   */
  protected destroyPlayer(): void {
    if (this.player) {
      for (const entry of this.handlers) {
        this.player.unbind(entry.eventName, entry.callback)
      }

      this.handlers.length = 0
      this.player.remove()
      this.player = undefined
    }

    this.containerElement?.remove()
    this.containerElement = undefined
  }

  /**
   * Exits fullscreen via Wistia API.
   *
   * Выходит из полноэкранного режима через Wistia API.
   */
  protected executeExitFullscreen(): void {
    this.player?.cancelFullscreen()
  }

  /**
   * Pauses Wistia playback.
   *
   * Ставит Wistia на паузу.
   */
  protected executePause(): void {
    this.player?.pause()
  }

  /**
   * Starts Wistia playback.
   *
   * Запускает воспроизведение Wistia.
   */
  protected executePlay(): void {
    this.player?.play()
  }

  /**
   * Requests fullscreen via Wistia API.
   *
   * Запрашивает полноэкранный режим через Wistia API.
   */
  protected executeRequestFullscreen(): void {
    this.player?.requestFullscreen()
  }

  /**
   * Seeks Wistia video to specified seconds.
   *
   * Перематывает видео Wistia на указанную секунду.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected executeSeek(seconds: number): void {
    this.player?.time(seconds)
  }

  /**
   * Sets Wistia mute state.
   *
   * Устанавливает беззвучный режим Wistia.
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
   * Sets Wistia playback rate.
   *
   * Устанавливает скорость воспроизведения Wistia.
   * @param rate playback rate / скорость воспроизведения
   */
  protected executeSetPlaybackRate(rate: number): void {
    this.player?.playbackRate(rate)
  }

  /**
   * Sets Wistia volume in `[0, 1]`.
   *
   * Устанавливает громкость Wistia.
   * @param volume normalized volume / нормализованная громкость
   */
  protected executeSetVolume(volume: number): void {
    this.player?.volume(volume)
  }

  /**
   * Stops playback and rewinds to start.
   *
   * Останавливает воспроизведение и сбрасывает позицию в начало.
   */
  protected executeStop(): void {
    this.player?.pause()
    this.player?.time(0)
  }

  /**
   * Syncs current state from Wistia video handle.
   *
   * Синхронизирует состояние с дескриптором Wistia.
   */
  protected executeSyncState(): void {
    if (!this.player) {
      return
    }

    this.updateTime(this.player.time(), this.player.duration())
    this.updateVolume(this.player.volume(), this.player.isMuted?.() ?? this.state.isMuted())
    this.updatePlaybackRate(this.player.playbackRate())
  }

  /**
   * Creates Wistia async container, pushes ready callback into `window._wq`, and loads `E-v1.js`.
   *
   * Создаёт контейнер Wistia, регистрирует обработчик в `window._wq` и загружает `E-v1.js`.
   * @param element container element / контейнер DOM
   * @param revision mount revision / ревизия монтирования
   */
  protected async mountPlayer(element: HTMLElement, revision: number): Promise<void> {
    const videoId = this.getVideoId()

    if (!isDomRuntime() || !videoId) {
      return
    }

    const container = document.createElement('div')
    container.className = `wistia_embed wistia_async_${videoId}`
    container.style.width = '100%'
    container.style.height = '100%'
    element.replaceChildren(container)
    this.containerElement = container

    const wistiaWindow = window as WistiaWindow
    wistiaWindow._wq = wistiaWindow._wq ?? []

    let resolveReady: ((video: WistiaVideoHandle | undefined) => void) | undefined
    let timeoutId: ReturnType<typeof setTimeout> | undefined

    const readyPromise = new Promise<WistiaVideoHandle | undefined>((resolve) => {
      resolveReady = resolve
    })

    const clearReadyTimer = (): void => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId)
        timeoutId = undefined
      }
    }

    const controls = this.config.isControls()

    wistiaWindow._wq.push({
      id: videoId,
      options: {
        autoPlay: this.config.isAutoplay(),
        muted: this.config.isMuted(),
        controlsVisibleOnLoad: controls,
        ...(controls
          ? {}
          : {
              playBarControl: false,
              playButton: false,
              smallPlayButton: false,
              volumeControl: false,
              fullscreenButton: false,
              settingsControl: false,
              chromeless: true
            })
      },
      onReady: (video) => {
        clearReadyTimer()
        resolveReady?.(video)
      }
    })

    try {
      await VideoScriptLoader.load(WISTIA_SCRIPT_URL)
    } catch (error) {
      clearReadyTimer()
      if (this.containerElement === container) {
        this.containerElement = undefined
      }
      container.remove()
      throw error
    }

    timeoutId = setTimeout(() => {
      resolveReady?.(undefined)
    }, WISTIA_READY_TIMEOUT_MS)

    const video = await readyPromise
    clearReadyTimer()

    if (!video) {
      if (this.containerElement === container) {
        this.containerElement = undefined
      }
      container.remove()
      ErrorCenterThrow.on({
        group: 'video',
        code: 'sdkUnavailable',
        message: 'Wistia SDK did not initialize video handle in time.'
      })
    }

    if (revision !== this.revision || this.destroyed) {
      video.remove()
      if (this.containerElement === container) {
        this.containerElement = undefined
      }
      container.remove()
      return
    }

    this.player = video
    this.bindPlayerEvents(video)
    this.executeSyncState()
    this.markReady()
  }

  /**
   * Parses a Wistia URL.
   *
   * Разбирает URL Wistia.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoWistia.parseUrl(source)
  }

  /**
   * Binds Wistia playback events.
   *
   * Привязывает события воспроизведения Wistia.
   * @param player Wistia video handle / дескриптор Wistia
   */
  private bindPlayerEvents(player: WistiaVideoHandle): void {
    const bind = (eventName: string, callback: WistiaEventCallback): void => {
      const wrapped: WistiaEventCallback = (...argumentsList) => {
        if (this.destroyed || this.player !== player) {
          return
        }

        callback(...argumentsList)
      }
      this.handlers.push({ eventName, callback: wrapped })
      player.bind(eventName, wrapped)
    }

    bind('play', () => {
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: player.time() })
    })

    bind('pause', () => {
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime: player.time() })
    })

    bind('end', () => {
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: player.time() })
    })

    bind('timechange', (seconds) => {
      if (typeof seconds === 'number' && Number.isFinite(seconds)) {
        this.updateTime(seconds, player.duration())
      }
    })

    bind('volumechange', (level) => {
      if (typeof level === 'number' && Number.isFinite(level)) {
        this.updateVolume(level, player.isMuted?.() ?? this.state.isMuted())
      }
    })

    bind('playbackratechange', (rate) => {
      if (typeof rate === 'number' && Number.isFinite(rate)) {
        this.updatePlaybackRate(rate)
      }
    })
  }
}
