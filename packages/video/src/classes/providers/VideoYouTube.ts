import { ErrorCenterThrow, isDomRuntime } from '@dxtmisha/functional-basic'
import { parseVideoTime } from '../../functions/parseVideoTime'
import type {
  YouTubePlayerInstance,
  YouTubeWindow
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

/** YouTube IFrame API script URL / URL скрипта YouTube IFrame API */
const YOUTUBE_SCRIPT_URL = 'https://www.youtube.com/iframe_api'

/** YouTube IFrame API ready timeout in ms / Таймаут ожидания готовности YouTube IFrame API в мс */
const YOUTUBE_API_READY_TIMEOUT_MS = 10000

/** Strict 11-character YouTube video ID pattern / Строгий шаблон 11-символьного ID YouTube */
const REGEXP_YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/

/** Supported YouTube hostnames / Поддерживаемые домены YouTube */
const YOUTUBE_HOSTS = /* #__PURE__ */ new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'music.youtube.com',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
  'youtu.be'
])

/** Regions where YouTube is dominant / Регионы популярности YouTube */
const YOUTUBE_REGIONS: readonly VideoRegion[] = ['global', 'america', 'europe', 'vietnam']

/** YouTube IFrame API capabilities / Возможности управления YouTube IFrame API */
const YOUTUBE_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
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
 * YouTube video controller backed by the official YouTube IFrame Player API.
 * Supports `youtube.com/watch`, `youtu.be`, `embed`, `shorts`, `live`, and `youtube-nocookie.com`.
 *
 * Контроллер YouTube на базе официального YouTube IFrame Player API.
 * Поддерживает `youtube.com/watch`, `youtu.be`, `embed`, `shorts`, `live` и `youtube-nocookie.com`.
 */
export class VideoYouTube extends VideoAbstract {
  /** Active YouTube player SDK instance / Активный экземпляр `YT.Player` */
  protected player?: YouTubePlayerInstance

  /** Container element passed to `YT.Player` / Контейнер для `YT.Player` */
  protected playerContainer?: HTMLDivElement

  /** Deferred play request queued before YouTube `onReady` fires / Отложенный запрос запуска до события `onReady` */
  protected pendingPlay: boolean = false

  /**
   * Checks whether the source URL belongs to YouTube and yields a valid video ID.
   *
   * Проверяет, принадлежит ли URL YouTube и содержит ли валидный ID видео.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Extracts video ID, playlist ID, start time, and media kind from a YouTube URL.
   *
   * Извлекает идентификатор видео, плейлист, время старта и тип контента из URL YouTube.
   * @param source candidate URL / проверяемый URL
   * @returns parsed metadata or undefined / разобранные метаданные или undefined
   */
  static parseUrl(source: string): VideoParsedSource | undefined {
    try {
      const url = new URL(source.trim())
      if (url.protocol !== 'https:' && url.protocol !== 'http:') {
        return undefined
      }

      const hostname = url.hostname.toLowerCase()

      if (!YOUTUBE_HOSTS.has(hostname)) {
        return undefined
      }

      const segments = url.pathname.split('/').filter(Boolean)
      let videoId = ''
      let mediaType: VideoParsedSource['mediaType'] = 'video'

      if (hostname === 'youtu.be') {
        videoId = segments[0] ?? ''
      } else if (segments[0] === 'watch') {
        videoId = url.searchParams.get('v') ?? ''
      } else if (segments[0] === 'embed' || segments[0] === 'v') {
        videoId = segments[1] ?? ''
      } else if (segments[0] === 'shorts') {
        videoId = segments[1] ?? ''
        mediaType = 'short'
      } else if (segments[0] === 'live') {
        videoId = segments[1] ?? ''
        mediaType = 'live'
      }

      if (!REGEXP_YOUTUBE_ID.test(videoId)) {
        return undefined
      }

      const startTime = parseVideoTime(url.searchParams.get('t') ?? url.searchParams.get('start'))
      const playlistId = url.searchParams.get('list') ?? undefined

      return {
        provider: 'youtube',
        videoId,
        sourceUrl: url.toString(),
        playlistId,
        startTime,
        mediaType
      }
    } catch {
      return undefined
    }
  }

  /**
   * Returns YouTube control capabilities.
   *
   * Возвращает возможности управления YouTube.
   * @returns capabilities object / объект возможностей
   */
  getCapabilities(): VideoCapabilities {
    return YOUTUBE_CAPABILITIES
  }

  /**
   * Builds the YouTube embed URL with configured player parameters.
   *
   * Формирует URL вставки YouTube с параметрами плеера.
   * @returns embed URL string / строка URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const youTubeOptions = this.config.getProviderOptions()?.youTube
    const host = youTubeOptions?.noCookie
      ? 'https://www.youtube-nocookie.com'
      : 'https://www.youtube.com'
    const startTime = this.config.getStartTime() ?? this.parsedSource?.startTime
    const endTime = this.config.getEndTime()
    const loop = this.config.isLoop()
    const playlist = youTubeOptions?.playlist
      ?? this.parsedSource?.playlistId
      ?? (loop ? videoId : undefined)

    return VideoEmbed.buildUrl(`${host}/embed/${videoId}`, {
      enablejsapi: 1,
      autoplay: this.config.isAutoplay() ? 1 : 0,
      mute: this.config.isMuted() ? 1 : 0,
      controls: this.config.isControls() ? 1 : 0,
      fs: this.config.isControls() ? 1 : 0,
      disablekb: this.config.isControls() ? undefined : 1,
      iv_load_policy: this.config.isControls() ? undefined : 3,
      loop: loop ? 1 : 0,
      playsinline: this.config.isPlaysInline() ? 1 : 0,
      start: startTime !== undefined && startTime > 0 ? Math.floor(startTime) : undefined,
      end: endTime !== undefined && endTime > 0 ? Math.floor(endTime) : undefined,
      hl: this.config.getLanguage(),
      rel: youTubeOptions?.related === false ? 0 : undefined,
      modestbranding: youTubeOptions?.modestBranding ? 1 : undefined,
      origin: youTubeOptions?.origin ?? (isDomRuntime() ? window.location.origin : undefined),
      playlist,
      ...youTubeOptions?.query
    })
  }

  /**
   * Returns configured poster or YouTube's standard high-quality thumbnail URL.
   *
   * Возвращает заданный постер или стандартный URL миниатюры YouTube.
   * @returns poster URL or undefined / URL обложки или undefined
   */
  override getPosterUrl(): string | undefined {
    const configured = super.getPosterUrl()
    if (configured) {
      return configured
    }

    const videoId = this.getVideoId()
    return videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : undefined
  }

  /**
   * Returns canonical provider name `'youtube'`.
   *
   * Возвращает каноническое имя провайдера `'youtube'`.
   * @returns `'youtube'`
   */
  getProviderName(): VideoProviderName {
    return 'youtube'
  }

  /**
   * Returns regions where YouTube is popular.
   *
   * Возвращает регионы популярности YouTube.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return YOUTUBE_REGIONS
  }

  /**
   * Stops time polling and destroys the `YT.Player` instance.
   *
   * Останавливает опрос времени и уничтожает `YT.Player`.
   */
  protected destroyPlayer(): void {
    this.pendingPlay = false
    this.stopTimePolling()
    if (typeof this.player?.destroy === 'function') {
      this.player.destroy()
    }
    this.player = undefined
    this.playerContainer?.remove()
    this.playerContainer = undefined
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
   * Pauses YouTube playback.
   *
   * Ставит YouTube на паузу.
   */
  protected executePause(): void {
    this.pendingPlay = false
    if (typeof this.player?.pauseVideo === 'function') {
      this.player.pauseVideo()
    }
  }

  /**
   * Starts YouTube playback, deferring until `onReady` if `YT.Player` methods are not attached yet.
   *
   * Запускает воспроизведение YouTube, откладывая вызов до `onReady`, если методы `YT.Player` ещё не готовы.
   */
  protected executePlay(): void {
    if (typeof this.player?.playVideo === 'function') {
      this.pendingPlay = false
      this.player.playVideo()
    } else if (this.player) {
      this.pendingPlay = true
    }
  }

  /**
   * Requests fullscreen on the underlying YouTube iframe.
   *
   * Запрашивает полноэкранный режим на iframe YouTube.
   */
  protected async executeRequestFullscreen(): Promise<void> {
    const iframeElement = typeof this.player?.getIframe === 'function' ? this.player.getIframe() : undefined
    if (iframeElement?.requestFullscreen) {
      await iframeElement.requestFullscreen()
    }
  }

  /**
   * Seeks YouTube player to specified seconds.
   *
   * Перематывает YouTube-плеер на указанную секунду.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected executeSeek(seconds: number): void {
    if (typeof this.player?.seekTo === 'function') {
      this.player.seekTo(seconds, true)
    }
  }

  /**
   * Sets YouTube playlist loop mode.
   *
   * Включает или отключает повтор в YouTube.
   * @param loop loop flag / флаг повтора
   */
  protected executeSetLoop(loop: boolean): void {
    if (typeof this.player?.setLoop === 'function') {
      this.player.setLoop(loop)
    }
  }

  /**
   * Mutes or unmutes YouTube audio.
   *
   * Включает или выключает звук в YouTube.
   * @param muted muted flag / флаг без звука
   */
  protected executeSetMuted(muted: boolean): void {
    if (muted) {
      if (typeof this.player?.mute === 'function') {
        this.player.mute()
      }
    } else if (typeof this.player?.unMute === 'function') {
      this.player.unMute()
    }
  }

  /**
   * Sets YouTube playback rate.
   *
   * Устанавливает скорость воспроизведения YouTube.
   * @param rate playback rate / скорость воспроизведения
   */
  protected executeSetPlaybackRate(rate: number): void {
    if (typeof this.player?.setPlaybackRate === 'function') {
      this.player.setPlaybackRate(rate)
    }
  }

  /**
   * Sets YouTube volume converting normalized `[0, 1]` to `[0, 100]`.
   *
   * Устанавливает громкость YouTube (`[0, 1]` -> `[0, 100]`).
   * @param volume normalized volume / нормализованная громкость
   */
  protected executeSetVolume(volume: number): void {
    if (typeof this.player?.setVolume === 'function') {
      this.player.setVolume(Math.round(volume * 100))
    }
  }

  /**
   * Stops YouTube playback.
   *
   * Останавливает воспроизведение YouTube.
   */
  protected executeStop(): void {
    this.pendingPlay = false
    if (typeof this.player?.stopVideo === 'function') {
      this.player.stopVideo()
    }
    this.stopTimePolling()
  }

  /**
   * Reads fresh playback state from `YT.Player`.
   *
   * Синхронизирует состояние с `YT.Player`.
   */
  protected executeSyncState(): void {
    if (!this.player || typeof this.player.getDuration !== 'function') {
      return
    }

    const duration = this.player.getDuration()
    const currentTime = typeof this.player.getCurrentTime === 'function' ? this.player.getCurrentTime() : 0
    const loadedFraction = typeof this.player.getVideoLoadedFraction === 'function' ? this.player.getVideoLoadedFraction() : 0
    const buffered = duration > 0 ? loadedFraction * duration : 0

    this.updateTime(currentTime, duration, buffered)
    if (typeof this.player.getVolume === 'function' && typeof this.player.isMuted === 'function') {
      this.updateVolume(this.player.getVolume() / 100, this.player.isMuted())
    }
    if (typeof this.player.getPlaybackRate === 'function') {
      this.updatePlaybackRate(this.player.getPlaybackRate())
    }
  }

  /**
   * Loads the YouTube IFrame API script (preserving existing ready callbacks) and initializes `YT.Player`.
   *
   * Загружает скрипт YouTube IFrame API (сохраняя существующий callback) и создаёт `YT.Player`.
   * @param element container element / контейнер DOM
   * @param revision mount revision / ревизия монтирования
   */
  protected async mountPlayer(element: HTMLElement, revision: number): Promise<void> {
    const videoId = this.getVideoId()

    if (!isDomRuntime() || !videoId) {
      return
    }

    await this.ensureYouTubeApi()

    if (revision !== this.revision || this.destroyed) {
      return
    }

    const youTubeWindow = window as YouTubeWindow
    const YouTubeApi = youTubeWindow.YT

    if (!YouTubeApi?.Player) {
      ErrorCenterThrow.on({
        group: 'video',
        code: 'sdkUnavailable',
        message: 'YouTube IFrame API failed to expose YT.Player.'
      })
    }

    const container = document.createElement('div')
    container.style.width = '100%'
    container.style.height = '100%'
    element.replaceChildren(container)
    this.playerContainer = container

    const youTubeOptions = this.config.getProviderOptions()?.youTube
    const host = youTubeOptions?.noCookie
      ? 'https://www.youtube-nocookie.com'
      : 'https://www.youtube.com'
    const startTime = this.config.getStartTime() ?? this.parsedSource?.startTime
    const endTime = this.config.getEndTime()
    const loop = this.config.isLoop()
    const embedOptions = this.config.getEmbed()

    this.player = new YouTubeApi.Player(container, {
      videoId,
      width: embedOptions?.width ?? '100%',
      height: embedOptions?.height ?? '100%',
      host,
      playerVars: {
        enablejsapi: 1,
        autoplay: this.config.isAutoplay() ? 1 : 0,
        mute: this.config.isMuted() ? 1 : 0,
        controls: this.config.isControls() ? 1 : 0,
        fs: this.config.isControls() ? 1 : 0,
        disablekb: this.config.isControls() ? undefined : 1,
        iv_load_policy: this.config.isControls() ? undefined : 3,
        loop: loop ? 1 : 0,
        playsinline: this.config.isPlaysInline() ? 1 : 0,
        start: startTime !== undefined && startTime > 0 ? Math.floor(startTime) : undefined,
        end: endTime !== undefined && endTime > 0 ? Math.floor(endTime) : undefined,
        hl: this.config.getLanguage(),
        rel: youTubeOptions?.related === false ? 0 : undefined,
        modestbranding: youTubeOptions?.modestBranding ? 1 : undefined,
        origin: youTubeOptions?.origin ?? window.location.origin,
        playlist: youTubeOptions?.playlist ?? this.parsedSource?.playlistId ?? (loop ? videoId : undefined)
      },
      events: {
        onReady: () => {
          if (revision !== this.revision || this.destroyed) {
            return
          }

          if (typeof this.player?.setVolume === 'function') {
            this.player.setVolume(Math.round(this.config.getVolume() * 100))
          }
          if (this.config.isMuted() && typeof this.player?.mute === 'function') {
            this.player.mute()
          }
          if (this.config.getPlaybackRate() !== 1 && typeof this.player?.setPlaybackRate === 'function') {
            this.player.setPlaybackRate(this.config.getPlaybackRate())
          }

          this.executeSyncState()
          this.markReady()

          if (this.pendingPlay && typeof this.player?.playVideo === 'function') {
            this.pendingPlay = false
            this.player.playVideo()
          }
        },
        onStateChange: (event) => {
          if (revision !== this.revision || this.destroyed) {
            return
          }

          this.handlePlayerStateChange(event.data)
        },
        onPlaybackRateChange: (event) => {
          if (revision !== this.revision || this.destroyed) {
            return
          }

          this.updatePlaybackRate(event.data)
        },
        onError: (event) => {
          if (revision !== this.revision || this.destroyed) {
            return
          }

          this.reportError('youtubeError', `YouTube player error code: ${event.data}.`, event.data)
        }
      }
    })
  }

  /**
   * Parses a YouTube source URL.
   *
   * Разбирает URL YouTube.
   * @param source source URL / исходный URL
   * @returns parsed metadata or undefined / разобранные метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoYouTube.parseUrl(source)
  }

  /**
   * Ensures `window.YT.Player` is loaded while preserving any pre-existing `onYouTubeIframeAPIReady` handler.
   *
   * Загружает `window.YT.Player`, сохраняя ранее зарегистрированный `onYouTubeIframeAPIReady`.
   */
  private async ensureYouTubeApi(): Promise<void> {
    const youTubeWindow = window as YouTubeWindow

    if (youTubeWindow.YT?.Player) {
      return
    }

    const previousHandler = youTubeWindow.onYouTubeIframeAPIReady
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

      if (youTubeWindow.onYouTubeIframeAPIReady === readyHandler) {
        youTubeWindow.onYouTubeIframeAPIReady = previousHandler
      }
    }

    const readyHandler = (): void => {
      cleanup()
      previousHandler?.()
      resolveReady?.()
    }

    youTubeWindow.onYouTubeIframeAPIReady = readyHandler

    try {
      await VideoScriptLoader.load(YOUTUBE_SCRIPT_URL, {
        checkReady: () => Boolean(youTubeWindow.YT?.Player)
      })
    } catch (error) {
      cleanup()
      throw error
    }

    if (youTubeWindow.YT?.Player) {
      cleanup()
      return
    }

    timeoutId = setTimeout(() => {
      cleanup()
      resolveReady?.()
    }, YOUTUBE_API_READY_TIMEOUT_MS)

    await readyPromise
  }

  /**
   * Maps YouTube numeric player state codes to unified lifecycle events and manages polling.
   *
   * Преобразует числовые состояния YouTube в унифицированные события и управляет опросом времени.
   * @param stateCode YouTube player state code / числовой код состояния YouTube
   */
  private handlePlayerStateChange(stateCode: number): void {
    if (stateCode === 1) {
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: this.player?.getCurrentTime() ?? 0 })
      this.startTimePolling(() => this.executeSyncState())
    } else if (stateCode === 2) {
      this.stopTimePolling()
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime: this.player?.getCurrentTime() ?? 0 })
    } else if (stateCode === 0) {
      this.stopTimePolling()
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: this.player?.getCurrentTime() ?? 0 })
    } else if (stateCode === 3) {
      this.updateStatus('buffering')
    } else if (stateCode === 5) {
      this.stopTimePolling()
      this.updateStatus('ready')
    }
  }
}
