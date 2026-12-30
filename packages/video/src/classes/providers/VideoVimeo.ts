import { ErrorCenterThrow, isDomRuntime } from '@dxtmisha/functional-basic'
import { parseVideoTime } from '../../functions/parseVideoTime'
import type { VimeoEventCallback, VimeoPlayerInstance, VimeoWindow } from '../../types/videoSdkTypes'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoScriptLoader } from '../Video/VideoScriptLoader'

/** Vimeo Player SDK script URL / URL скрипта Vimeo Player SDK */
const VIMEO_SCRIPT_URL = 'https://player.vimeo.com/api/player.js'

/** Numeric Vimeo ID matcher / Шаблон числового ID Vimeo */
const REGEXP_VIMEO_ID = /^\d+$/

/** Vimeo private access hash matcher / Шаблон хэша доступа Vimeo */
const REGEXP_VIMEO_HASH = /^[A-Za-z0-9]+$/

/** Hex color matcher without leading hash / Шаблон HEX-цвета без решётки */
const REGEXP_HEX_COLOR = /^[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/

/** Regions where Vimeo is widely used / Регионы популярности Vimeo */
const VIMEO_REGIONS: readonly VideoRegion[] = ['global', 'america', 'europe', 'vietnam']

/** Vimeo SDK capabilities / Возможности управления Vimeo SDK */
const VIMEO_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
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
 * Vimeo video controller backed by the official Vimeo `player.js` SDK.
 *
 * Контроллер видео Vimeo на базе официального SDK `player.js`.
 */
export class VideoVimeo extends VideoAbstract {
  /** Mounted iframe element / Смонтированный iframe */
  protected iframeElement?: HTMLIFrameElement

  /** Active Vimeo player SDK instance / Активный экземпляр `Vimeo.Player` */
  protected player?: VimeoPlayerInstance

  /** Registered SDK event handlers for cleanup / Зарегистрированные обработчики событий SDK */
  private readonly handlers: Array<{ eventName: string, callback: VimeoEventCallback }> = []

  /**
   * Checks whether the source URL belongs to Vimeo.
   *
   * Проверяет, принадлежит ли URL Vimeo.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses Vimeo watch, channel, group, manage, ondemand, and player URLs.
   *
   * Разбирает URL Vimeo (watch, channel, group, manage, ondemand, player).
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

      if (hostname !== 'vimeo.com' && hostname !== 'www.vimeo.com' && hostname !== 'player.vimeo.com') {
        return undefined
      }

      let videoId = ''
      const rawHash = url.searchParams.get('h')
      let hash = rawHash && REGEXP_VIMEO_HASH.test(rawHash) ? rawHash : undefined

      if (hostname === 'player.vimeo.com' && segments[0] === 'video') {
        videoId = segments[1] ?? ''
      } else if (segments[0] === 'channels' && segments[2]) {
        videoId = segments[2]
      } else if (segments[0] === 'groups' && segments[2] === 'videos' && segments[3]) {
        videoId = segments[3]
      } else if (segments[0] === 'manage' && segments[1] === 'videos' && segments[2]) {
        videoId = segments[2]
      } else if (segments[0] === 'ondemand' && segments[2]) {
        videoId = segments[2]
      } else if (segments[0]) {
        videoId = segments[0]
        if (!hash && segments[1] && REGEXP_VIMEO_HASH.test(segments[1])) {
          hash = segments[1]
        }
      }

      if (!REGEXP_VIMEO_ID.test(videoId)) {
        return undefined
      }

      const startTime = parseVideoTime(url.hash.replace(/^#t=/i, '') || undefined)

      return {
        provider: 'vimeo',
        videoId,
        sourceUrl: url.toString(),
        hash,
        startTime,
        mediaType: 'video'
      }
    } catch {
      return undefined
    }
  }

  /**
   * Returns Vimeo capabilities.
   *
   * Возвращает возможности управления Vimeo.
   * @returns capabilities object / объект возможностей
   */
  getCapabilities(): VideoCapabilities {
    return VIMEO_CAPABILITIES
  }

  /**
   * Builds the Vimeo player embed URL.
   *
   * Формирует URL вставки Vimeo.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const videoId = this.getVideoId()

    if (!videoId) {
      return ''
    }

    const vimeoOptions = this.config.getProviderOptions()?.vimeo
    const startTime = this.config.getStartTime() ?? this.parsedSource?.startTime
    const hashFragment = startTime !== undefined && startTime > 0 ? `t=${Math.floor(startTime)}s` : undefined
    const rawColor = vimeoOptions?.color?.replace(/^#/, '')
    const color = rawColor && REGEXP_HEX_COLOR.test(rawColor) ? rawColor : undefined

    return VideoEmbed.buildUrl(
      `https://player.vimeo.com/video/${videoId}`,
      {
        h: this.parsedSource?.hash,
        autoplay: this.config.isAutoplay() ? 1 : 0,
        muted: this.config.isMuted() ? 1 : 0,
        loop: this.config.isLoop() ? 1 : 0,
        controls: this.config.isControls() ? 1 : 0,
        playsinline: this.config.isPlaysInline() ? 1 : 0,
        dnt: vimeoOptions?.dnt ? 1 : undefined,
        color,
        title: vimeoOptions?.title !== undefined ? (vimeoOptions.title ? 1 : 0) : undefined,
        byline: vimeoOptions?.byline !== undefined ? (vimeoOptions.byline ? 1 : 0) : undefined,
        portrait: vimeoOptions?.portrait !== undefined ? (vimeoOptions.portrait ? 1 : 0) : undefined,
        background: vimeoOptions?.background ? 1 : undefined,
        ...vimeoOptions?.query
      },
      hashFragment
    )
  }

  /**
   * Returns canonical provider name `'vimeo'`.
   *
   * Возвращает каноническое имя провайдера `'vimeo'`.
   * @returns `'vimeo'`
   */
  getProviderName(): VideoProviderName {
    return 'vimeo'
  }

  /**
   * Returns regions where Vimeo is popular.
   *
   * Возвращает регионы популярности Vimeo.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return VIMEO_REGIONS
  }

  /**
   * Returns Vimeo's official oEmbed URL for async thumbnail lookup.
   *
   * Возвращает официальный URL oEmbed Vimeo для получения миниатюры.
   * @returns oEmbed URL or undefined / URL oEmbed или undefined
   */
  protected override getOembedUrl(): string | undefined {
    const sourceUrl = this.parsedSource?.sourceUrl
    return sourceUrl
      ? `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(sourceUrl)}`
      : undefined
  }

  /**
   * Unbinds events and destroys the Vimeo player instance.
   *
   * Отписывает события и уничтожает экземпляр плеера Vimeo.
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
      this.iframeElement?.remove()
      this.iframeElement = undefined
    }
  }

  /**
   * Exits fullscreen via Vimeo SDK.
   *
   * Выходит из полноэкранного режима через Vimeo SDK.
   */
  protected async executeExitFullscreen(): Promise<void> {
    await this.player?.exitFullscreen()
  }

  /**
   * Exits Picture-in-Picture via Vimeo SDK.
   *
   * Выходит из Picture-in-Picture через Vimeo SDK.
   */
  protected async executeExitPictureInPicture(): Promise<void> {
    await this.player?.exitPictureInPicture()
  }

  /**
   * Pauses Vimeo playback.
   *
   * Ставит Vimeo на паузу.
   */
  protected async executePause(): Promise<void> {
    await this.player?.pause()
  }

  /**
   * Starts Vimeo playback.
   *
   * Запускает воспроизведение Vimeo.
   */
  protected async executePlay(): Promise<void> {
    if (!this.player) {
      return
    }

    try {
      await this.player.play()
    } catch (error) {
      const errorName = error instanceof Error ? error.name : (typeof error === 'object' && error !== null && 'name' in error ? String((error as { name?: unknown }).name) : '')
      if (errorName === 'NotAllowedError' || errorName === 'AbortError' || errorName === 'PlayInterrupted') {
        return
      }
      throw error
    }
  }

  /**
   * Requests fullscreen via Vimeo SDK.
   *
   * Запрашивает полноэкранный режим через Vimeo SDK.
   */
  protected async executeRequestFullscreen(): Promise<void> {
    await this.player?.requestFullscreen()
  }

  /**
   * Requests Picture-in-Picture via Vimeo SDK.
   *
   * Запрашивает Picture-in-Picture через Vimeo SDK.
   */
  protected async executeRequestPictureInPicture(): Promise<void> {
    await this.player?.requestPictureInPicture()
  }

  /**
   * Seeks Vimeo player to specified seconds.
   *
   * Перематывает Vimeo на указанную секунду.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected async executeSeek(seconds: number): Promise<void> {
    await this.player?.setCurrentTime(seconds)
  }

  /**
   * Sets Vimeo loop state.
   *
   * Устанавливает повтор Vimeo.
   * @param loop loop flag / флаг повтора
   */
  protected async executeSetLoop(loop: boolean): Promise<void> {
    await this.player?.setLoop(loop)
  }

  /**
   * Sets Vimeo mute state.
   *
   * Устанавливает беззвучный режим Vimeo.
   * @param muted muted flag / флаг без звука
   */
  protected async executeSetMuted(muted: boolean): Promise<void> {
    await this.player?.setMuted(muted)
  }

  /**
   * Sets Vimeo playback rate.
   *
   * Устанавливает скорость воспроизведения Vimeo.
   * @param rate playback rate / скорость воспроизведения
   */
  protected async executeSetPlaybackRate(rate: number): Promise<void> {
    await this.player?.setPlaybackRate(rate)
  }

  /**
   * Sets Vimeo volume in `[0, 1]`.
   *
   * Устанавливает громкость Vimeo в `[0, 1]`.
   * @param volume normalized volume / нормализованная громкость
   */
  protected async executeSetVolume(volume: number): Promise<void> {
    await this.player?.setVolume(volume)
  }

  /**
   * Stops playback via `unload()`.
   *
   * Останавливает воспроизведение через `unload()`.
   */
  protected async executeStop(): Promise<void> {
    await this.player?.unload()
  }

  /**
   * Synchronizes current state from Vimeo SDK.
   *
   * Синхронизирует состояние с Vimeo SDK.
   */
  protected async executeSyncState(): Promise<void> {
    const activePlayer = this.player

    if (!activePlayer) {
      return
    }

    const [currentTime, duration, volume, muted, playbackRate, loop] = await Promise.all([
      activePlayer.getCurrentTime(),
      activePlayer.getDuration(),
      activePlayer.getVolume(),
      activePlayer.getMuted(),
      activePlayer.getPlaybackRate(),
      activePlayer.getLoop()
    ])

    if (this.destroyed || this.player !== activePlayer) {
      return
    }

    this.updateTime(currentTime, duration)
    this.updateVolume(volume, muted)
    this.updatePlaybackRate(playbackRate)
    this.state.setLoop(loop)
  }

  /**
   * Loads Vimeo `player.js`, mounts the iframe, and binds SDK events.
   *
   * Загружает `player.js`, монтирует iframe и привязывает события SDK.
   * @param element container element / контейнер DOM
   * @param revision mount revision / ревизия монтирования
   */
  protected async mountPlayer(element: HTMLElement, revision: number): Promise<void> {
    if (!isDomRuntime()) {
      return
    }

    const vimeoWindow = window as VimeoWindow
    await VideoScriptLoader.load(VIMEO_SCRIPT_URL, {
      checkReady: () => Boolean(vimeoWindow.Vimeo?.Player)
    })

    if (revision !== this.revision || this.destroyed) {
      return
    }

    if (!vimeoWindow.Vimeo?.Player) {
      ErrorCenterThrow.on({
        group: 'video',
        code: 'sdkUnavailable',
        message: 'Vimeo SDK failed to expose Vimeo.Player.'
      })
    }

    const iframeElement = VideoEmbed.createIframeElement(this.getEmbedAttributes())

    if (!iframeElement) {
      return
    }

    this.iframeElement = iframeElement
    element.replaceChildren(iframeElement)

    const player = new vimeoWindow.Vimeo.Player(iframeElement)
    this.player = player
    this.bindPlayerEvents(player)

    await player.ready()

    if (revision !== this.revision || this.destroyed) {
      return
    }

    await player.setVolume(this.config.getVolume())
    if (revision !== this.revision || this.destroyed) {
      return
    }

    if (this.config.isMuted()) {
      await player.setMuted(true)
      if (revision !== this.revision || this.destroyed) {
        return
      }
    }

    if (this.config.getPlaybackRate() !== 1) {
      await player.setPlaybackRate(this.config.getPlaybackRate())
      if (revision !== this.revision || this.destroyed) {
        return
      }
    }

    await this.executeSyncState()

    if (revision !== this.revision || this.destroyed) {
      return
    }

    this.markReady()
  }

  /**
   * Parses a Vimeo URL.
   *
   * Разбирает URL Vimeo.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoVimeo.parseUrl(source)
  }

  /**
   * Binds Vimeo SDK lifecycle events.
   *
   * Привязывает события жизненного цикла Vimeo SDK.
   * @param player Vimeo player instance / экземпляр плеера Vimeo
   */
  private bindPlayerEvents(player: VimeoPlayerInstance): void {
    const bind = (eventName: string, callback: VimeoEventCallback): void => {
      const wrapped: VimeoEventCallback = (data) => {
        if (this.destroyed || this.player !== player) {
          return
        }

        callback(data)
      }
      this.handlers.push({ eventName, callback: wrapped })
      player.on(eventName, wrapped)
    }

    bind('play', (data) => {
      const seconds = typeof data?.seconds === 'number' && Number.isFinite(data.seconds) ? data.seconds : this.state.getCurrentTime()
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: seconds })
    })

    bind('pause', (data) => {
      const seconds = typeof data?.seconds === 'number' && Number.isFinite(data.seconds) ? data.seconds : this.state.getCurrentTime()
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime: seconds })
    })

    bind('ended', (data) => {
      const seconds = typeof data?.seconds === 'number' && Number.isFinite(data.seconds) ? data.seconds : this.state.getCurrentTime()
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: seconds })
    })

    bind('bufferstart', () => {
      this.updateStatus('buffering')
    })

    bind('bufferend', () => {
      this.updateStatus('playing')
    })

    bind('timeupdate', (data) => {
      const seconds = typeof data?.seconds === 'number' && Number.isFinite(data.seconds) ? data.seconds : this.state.getCurrentTime()
      const duration = typeof data?.duration === 'number' && Number.isFinite(data.duration) ? data.duration : undefined
      this.updateTime(seconds, duration)
    })

    bind('volumechange', (data) => {
      const volume = typeof data?.volume === 'number' && Number.isFinite(data.volume) ? data.volume : this.state.getVolume()
      const muted = typeof data?.muted === 'boolean' ? data.muted : this.state.isMuted()
      this.updateVolume(volume, muted)
    })

    bind('playbackratechange', (data) => {
      if (typeof data?.playbackRate === 'number' && Number.isFinite(data.playbackRate)) {
        this.updatePlaybackRate(data.playbackRate)
      }
    })

    bind('seeked', (data) => {
      const seconds = typeof data?.seconds === 'number' && Number.isFinite(data.seconds) ? data.seconds : this.state.getCurrentTime()
      this.state.setCurrentTime(seconds)
      this.events.emit('seeked', { currentTime: seconds })
    })

    bind('fullscreenchange', (data) => {
      const fullscreen = data?.fullscreen === true
      this.state.setFullscreen(fullscreen)
      this.events.emit('fullscreenchange', { fullscreen })
    })

    bind('error', (data) => {
      this.reportError('vimeoError', 'Vimeo player error.', data)
    })
  }
}
