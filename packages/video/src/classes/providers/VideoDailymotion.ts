import { ErrorCenterThrow, getElementId, isDomRuntime } from '@dxtmisha/functional-basic'
import type {
  DailymotionEventCallback,
  DailymotionPlayerInstance,
  DailymotionWindow
} from '../../types/videoSdkTypes'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VIDEO_EMBED_ONLY_CAPABILITIES, VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoScriptLoader } from '../Video/VideoScriptLoader'

/** Regions where Dailymotion is popular / Регионы популярности Dailymotion */
const DAILYMOTION_REGIONS: readonly VideoRegion[] = ['global', 'europe', 'vietnam']

/** Matches Dailymotion alphanumeric video IDs / Шаблон идентификатора видео Dailymotion */
const REGEXP_DAILYMOTION_ID = /^[A-Za-z0-9]+$/

/** Matches Dailymotion Player HTML path with optional player ID / Шаблон пути плеера Dailymotion */
const REGEXP_DAILYMOTION_PLAYER_PATH = /^\/player\/([A-Za-z0-9]+)\.html$/

/** Full capabilities when Dailymotion Web SDK `playerId` is configured / Возможности при заданном `playerId` */
const DAILYMOTION_SDK_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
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
 * Dailymotion video controller.
 * Returns `isControl() === true` when a Dailymotion Studio `playerId` is provided (via URL or `providerOptions.dailymotion.playerId`)
 * and loads the Dailymotion Web SDK. Without `playerId`, falls back cleanly to standard embed mode (`isControl() === false`).
 *
 * Контроллер Dailymotion.
 * Возвращает `isControl() === true` при наличии `playerId` (из URL или `providerOptions.dailymotion.playerId`)
 * и использует Dailymotion Web SDK. Без `playerId` работает в стандартном режиме вставки (`isControl() === false`).
 */
export class VideoDailymotion extends VideoAbstract {
  /** Active Web SDK player instance / Активный экземпляр Dailymotion Web SDK */
  protected player?: DailymotionPlayerInstance

  /** Container element hosting Dailymotion Web SDK player / Контейнер плеера Dailymotion Web SDK */
  protected playerContainer?: HTMLDivElement

  /** Fallback standard iframe element / Резервный iframe */
  protected iframeElement?: HTMLIFrameElement

  /** Bound Web SDK event handlers / Привязанные обработчики событий */
  private readonly handlers: Array<{ eventName: string, callback: DailymotionEventCallback }> = []

  /**
   * Checks whether the source URL belongs to Dailymotion.
   *
   * Проверяет, принадлежит ли URL Dailymotion.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `dailymotion.com/video`, `dai.ly`, `embed/video`, and `geo.dailymotion.com/player` URLs.
   *
   * Разбирает URL Dailymotion.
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
      let playerId: string | undefined

      if (hostname === 'dai.ly') {
        videoId = segments[0] ?? ''
      } else if (hostname === 'geo.dailymotion.com') {
        videoId = url.searchParams.get('video') ?? ''
        const playerMatch = REGEXP_DAILYMOTION_PLAYER_PATH.exec(url.pathname)
        if (playerMatch) {
          playerId = playerMatch[1]
        }
      } else if (hostname === 'dailymotion.com' || hostname === 'www.dailymotion.com') {
        if (segments[0] === 'video' && segments[1]) {
          videoId = segments[1].split('_')[0] ?? ''
        } else if (segments[0] === 'embed' && segments[1] === 'video' && segments[2]) {
          videoId = segments[2]
        }
      } else {
        return undefined
      }

      if (!REGEXP_DAILYMOTION_ID.test(videoId)) {
        return undefined
      }

      return {
        provider: 'dailymotion',
        videoId,
        sourceUrl: url.toString(),
        playerId,
        mediaType: 'video'
      }
    } catch {
      return undefined
    }
  }

  /**
   * Returns SDK capabilities when `playerId` is available, otherwise embed-only capabilities.
   *
   * Возвращает возможности SDK при наличии `playerId`, иначе только вставку.
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    return this.getResolvedPlayerId() ? DAILYMOTION_SDK_CAPABILITIES : VIDEO_EMBED_ONLY_CAPABILITIES
  }

  /**
   * Builds the Dailymotion embed URL.
   *
   * Формирует URL вставки Dailymotion.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const playerId = this.getResolvedPlayerId()
    const dailymotionOptions = this.config.getProviderOptions()?.dailymotion
    const baseUrl = playerId
      ? `https://geo.dailymotion.com/player/${playerId}.html`
      : 'https://geo.dailymotion.com/player.html'

    return VideoEmbed.buildUrl(baseUrl, {
      video: videoId,
      autoplay: this.config.isAutoplay() ? 1 : undefined,
      mute: this.config.isMuted() ? 1 : undefined,
      startTime: this.config.getStartTime() !== undefined ? Math.floor(this.config.getStartTime() ?? 0) : undefined,
      ...dailymotionOptions?.query
    })
  }

  /**
   * Returns configured poster or Dailymotion's official thumbnail redirect URL.
   *
   * Возвращает заданный постер или официальный URL миниатюры Dailymotion.
   * @returns poster URL or undefined / URL обложки или undefined
   */
  override getPosterUrl(): string | undefined {
    const configured = super.getPosterUrl()
    if (configured) {
      return configured
    }

    const videoId = this.getVideoId()
    return videoId ? `https://www.dailymotion.com/thumbnail/video/${videoId}` : undefined
  }

  /**
   * Returns canonical provider name `'dailymotion'`.
   *
   * Возвращает каноническое имя провайдера `'dailymotion'`.
   * @returns `'dailymotion'`
   */
  getProviderName(): VideoProviderName {
    return 'dailymotion'
  }

  /**
   * Returns regions where Dailymotion is popular.
   *
   * Возвращает регионы популярности Dailymotion.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return DAILYMOTION_REGIONS
  }

  /**
   * Destroys active Web SDK player or fallback iframe.
   *
   * Уничтожает экземпляр Web SDK или резервный iframe.
   */
  protected destroyPlayer(): void {
    if (this.player) {
      for (const entry of this.handlers) {
        this.player.off(entry.eventName, entry.callback)
      }

      this.handlers.length = 0
      this.player.destroy()
      this.player = undefined
    }

    this.playerContainer?.remove()
    this.playerContainer = undefined
    this.iframeElement?.remove()
    this.iframeElement = undefined
  }

  /**
   * Exits fullscreen via Web SDK.
   *
   * Выходит из полноэкранного режима.
   */
  protected executeExitFullscreen(): void {
    this.player?.setFullscreen(false)
  }

  /**
   * Pauses playback via Web SDK.
   *
   * Ставит воспроизведение на паузу.
   */
  protected executePause(): void {
    this.player?.pause()
  }

  /**
   * Starts playback via Web SDK.
   *
   * Запускает воспроизведение через Web SDK.
   */
  protected executePlay(): void {
    this.player?.play()
  }

  /**
   * Requests fullscreen via Web SDK.
   *
   * Запрашивает полноэкранный режим.
   */
  protected executeRequestFullscreen(): void {
    this.player?.setFullscreen(true)
  }

  /**
   * Seeks via Web SDK.
   *
   * Перематывает видео через Web SDK.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected executeSeek(seconds: number): void {
    this.player?.seek(seconds)
  }

  /**
   * Sets mute state via Web SDK.
   *
   * Устанавливает беззвучный режим.
   * @param muted muted flag / флаг без звука
   */
  protected executeSetMuted(muted: boolean): void {
    this.player?.setMute(muted)
  }

  /**
   * Sets volume via Web SDK.
   *
   * Устанавливает громкость через Web SDK.
   * @param volume normalized volume in `[0, 1]` / громкость в `[0, 1]`
   */
  protected executeSetVolume(volume: number): void {
    this.player?.setVolume(volume)
  }

  /**
   * Stops playback by pausing and seeking to zero.
   *
   * Останавливает воспроизведение и перематывает в начало.
   */
  protected executeStop(): void {
    this.player?.pause()
    this.player?.seek(0)
  }

  /**
   * Reads fresh state from Dailymotion Web SDK.
   *
   * Синхронизирует состояние с Dailymotion Web SDK.
   */
  protected async executeSyncState(): Promise<void> {
    const activePlayer = this.player

    if (!activePlayer) {
      return
    }

    const playerState = await activePlayer.getState()

    if (this.destroyed || this.player !== activePlayer) {
      return
    }

    const currentTime = typeof playerState.videoTime === 'number' && Number.isFinite(playerState.videoTime) ? playerState.videoTime : this.state.getCurrentTime()
    const duration = typeof playerState.videoDuration === 'number' && Number.isFinite(playerState.videoDuration) ? playerState.videoDuration : undefined
    this.updateTime(currentTime, duration)

    if (typeof playerState.playerVolume === 'number' && Number.isFinite(playerState.playerVolume)) {
      const muted = typeof playerState.playerIsMuted === 'boolean' ? playerState.playerIsMuted : this.state.isMuted()
      this.updateVolume(playerState.playerVolume, muted)
    }
  }

  /**
   * Mounts Dailymotion Web SDK when `playerId` is present, otherwise inserts standard iframe.
   *
   * Монтирует Dailymotion Web SDK при наличии `playerId`, иначе вставляет стандартный iframe.
   * @param element container element / контейнер DOM
   * @param revision mount revision / ревизия монтирования
   */
  protected async mountPlayer(element: HTMLElement, revision: number): Promise<void> {
    if (!isDomRuntime()) {
      return
    }

    const videoId = this.getVideoId()
    const playerId = this.getResolvedPlayerId()

    if (!videoId) {
      return
    }

    if (!playerId) {
      const iframeElement = VideoEmbed.createIframeElement(this.getEmbedAttributes())
      if (iframeElement) {
        this.iframeElement = iframeElement
        element.replaceChildren(iframeElement)
        this.markReady()
      }
      return
    }

    const dailymotionWindow = window as DailymotionWindow
    const scriptUrl = `https://geo.dailymotion.com/libs/player/${playerId}.js`

    await VideoScriptLoader.load(scriptUrl, {
      checkReady: () => Boolean(dailymotionWindow.dailymotion?.createPlayer)
    })

    if (revision !== this.revision || this.destroyed) {
      return
    }

    if (!dailymotionWindow.dailymotion?.createPlayer) {
      ErrorCenterThrow.on({
        group: 'video',
        code: 'sdkUnavailable',
        message: 'Dailymotion SDK failed to expose createPlayer().'
      })
    }

    const container = document.createElement('div')
    container.style.width = '100%'
    container.style.height = '100%'
    element.replaceChildren(container)

    const containerId = getElementId(container)
    const player = await dailymotionWindow.dailymotion.createPlayer(containerId, {
      video: videoId,
      player: playerId,
      params: {
        autoplay: this.config.isAutoplay(),
        mute: this.config.isMuted(),
        startTime: this.config.getStartTime()
      }
    })

    if (revision !== this.revision || this.destroyed) {
      player.destroy()
      container.remove()
      return
    }

    this.playerContainer = container
    this.player = player
    this.bindPlayerEvents(player)
    this.markReady()
  }

  /**
   * Parses a Dailymotion URL.
   *
   * Разбирает URL Dailymotion.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoDailymotion.parseUrl(source)
  }

  /**
   * Resolves Dailymotion Studio Player ID from options or parsed URL.
   *
   * Возвращает `playerId` из опций или разобранного URL.
   * @returns player ID or undefined / идентификатор плеера или undefined
   */
  private getResolvedPlayerId(): string | undefined {
    const candidate = this.config.getProviderOptions()?.dailymotion?.playerId ?? this.parsedSource?.playerId
    return candidate && REGEXP_DAILYMOTION_ID.test(candidate) ? candidate : undefined
  }

  /**
   * Binds Dailymotion Web SDK events.
   *
   * Привязывает события Dailymotion Web SDK.
   * @param player player instance / экземпляр плеера
   */
  private bindPlayerEvents(player: DailymotionPlayerInstance): void {
    const bind = (eventName: string, callback: DailymotionEventCallback): void => {
      const wrapped: DailymotionEventCallback = (state) => {
        if (this.destroyed || this.player !== player) {
          return
        }

        callback(state)
      }
      this.handlers.push({ eventName, callback: wrapped })
      player.on(eventName, wrapped)
    }

    bind('play', () => {
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: this.state.getCurrentTime() })
    })

    bind('pause', () => {
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime: this.state.getCurrentTime() })
    })

    bind('end', () => {
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: this.state.getCurrentTime() })
    })

    bind('timeupdate', (state) => {
      const currentTime = typeof state?.videoTime === 'number' && Number.isFinite(state.videoTime) ? state.videoTime : this.state.getCurrentTime()
      const duration = typeof state?.videoDuration === 'number' && Number.isFinite(state.videoDuration) ? state.videoDuration : undefined
      this.updateTime(currentTime, duration)
    })

    bind('volumechange', (state) => {
      const volume = typeof state?.playerVolume === 'number' && Number.isFinite(state.playerVolume) ? state.playerVolume : this.state.getVolume()
      const muted = typeof state?.playerIsMuted === 'boolean' ? state.playerIsMuted : this.state.isMuted()
      this.updateVolume(volume, muted)
    })

    bind('error', (state) => {
      this.reportError('dailymotionError', 'Dailymotion player error.', state)
    })
  }
}
