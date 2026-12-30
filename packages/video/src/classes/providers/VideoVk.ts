import { ErrorCenterThrow, isDomRuntime } from '@dxtmisha/functional-basic'
import { parseVideoTime } from '../../functions/parseVideoTime'
import type { VkEventCallback, VkVideoPlayerInstance, VkWindow } from '../../types/videoSdkTypes'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'
import { VideoScriptLoader } from '../Video/VideoScriptLoader'

/** VK VideoPlayer JS API script URL / URL скрипта VK VideoPlayer JS API */
const VK_SCRIPT_URL = 'https://vk.com/js/api/videoplayer.js'

/** Regions where VK Video is popular / Регионы популярности VK Видео */
const VK_REGIONS: readonly VideoRegion[] = ['russia']

/** Supported VK hostnames / Поддерживаемые домены VK */
const VK_HOSTS = /* #__PURE__ */ new Set(['vk.com', 'www.vk.com', 'm.vk.com', 'vkvideo.ru', 'www.vkvideo.ru'])

/** Matches `/video-123_456` or `/clip-123_456` / Шаблон пути видео/клипа VK */
const REGEXP_VK_PATH = /\/(video|clip)(-?\d+)_(\d+)/

/** VK owner ID matcher / Шаблон идентификатора владельца VK */
const REGEXP_VK_OWNER_ID = /^-?\d+$/

/** VK video ID matcher / Шаблон идентификатора видео VK */
const REGEXP_VK_VIDEO_ID = /^\d+$/

/** VK VideoPlayer JS API capabilities / Возможности управления VK VideoPlayer */
const VK_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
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
 * VK Video / VK Video (`vkvideo.ru`) controller backed by `VK.VideoPlayer` JS API (`js_api=1`).
 *
 * Контроллер VK Видео (`vk.com` / `vkvideo.ru`) на базе `VK.VideoPlayer` JS API (`js_api=1`).
 */
export class VideoVk extends VideoAbstract {
  /** Mounted VK iframe element / Смонтированный iframe VK */
  protected iframeElement?: HTMLIFrameElement

  /** Active VK VideoPlayer instance / Активный экземпляр `VK.VideoPlayer` */
  protected player?: VkVideoPlayerInstance

  /** Deferred play request queued before VK `inited` fires / Отложенный запрос запуска до `inited` */
  protected pendingPlay: boolean = false

  /** Subscribed event handlers for cleanup / Подписанные обработчики событий */
  private readonly handlers: Array<{ eventName: string, callback: VkEventCallback }> = []

  /**
   * Checks whether the source URL belongs to VK Video.
   *
   * Проверяет, принадлежит ли URL VK Видео.
   * @param source candidate URL / проверяемый URL
   * @returns true if supported / true, если URL поддерживается
   */
  static canHandleUrl(source: string): boolean {
    return this.parseUrl(source) !== undefined
  }

  /**
   * Parses `vk.com`/`vkvideo.ru` video, clip, and `video_ext.php` URLs (including negative `oid` and `hash`).
   *
   * Разбирает URL видео, клипов и `video_ext.php` (включая отрицательный `oid` и `hash`).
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

      if (!VK_HOSTS.has(hostname)) {
        return undefined
      }

      if (url.pathname.endsWith('/video_ext.php')) {
        const ownerId = url.searchParams.get('oid') ?? ''
        const videoId = url.searchParams.get('id') ?? ''
        const hash = url.searchParams.get('hash') ?? undefined

        if (!REGEXP_VK_OWNER_ID.test(ownerId) || !REGEXP_VK_VIDEO_ID.test(videoId)) {
          return undefined
        }

        return {
          provider: 'vk',
          ownerId,
          videoId,
          hash,
          sourceUrl: url.toString(),
          startTime: parseVideoTime(url.searchParams.get('t')),
          mediaType: 'video'
        }
      }

      const match = REGEXP_VK_PATH.exec(url.pathname)
      if (!match) {
        return undefined
      }

      return {
        provider: 'vk',
        ownerId: match[2],
        videoId: match[3],
        hash: url.searchParams.get('hash') ?? undefined,
        sourceUrl: url.toString(),
        startTime: parseVideoTime(url.searchParams.get('t')),
        mediaType: match[1] === 'clip' ? 'clip' : 'video'
      }
    } catch {
      return undefined
    }
  }

  /**
   * Returns VK VideoPlayer capabilities.
   *
   * Возвращает возможности управления VK Видео.
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    return VK_CAPABILITIES
  }

  /**
   * Builds the VK `video_ext.php` embed URL with `js_api=1`.
   *
   * Формирует URL вставки VK `video_ext.php` с `js_api=1`.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    const ownerId = this.parsedSource?.ownerId
    const videoId = this.getVideoId()

    if (!ownerId || !videoId) {
      return ''
    }

    const vkOptions = this.config.getProviderOptions()?.vk
    const startTime = this.config.getStartTime() ?? this.parsedSource?.startTime
    const rawHd = vkOptions?.hd
    const hd = typeof rawHd === 'number' && Number.isInteger(rawHd) && rawHd >= 1 && rawHd <= 4 ? rawHd : 2

    return VideoEmbed.buildUrl('https://vk.com/video_ext.php', {
      oid: ownerId,
      id: videoId,
      hash: vkOptions?.hash ?? this.parsedSource?.hash,
      hd,
      autoplay: this.config.isAutoplay() ? 1 : 0,
      js_api: 1,
      t: startTime !== undefined && startTime > 0 ? Math.floor(startTime) : undefined,
      ...vkOptions?.query
    })
  }

  /**
   * Returns canonical provider name `'vk'`.
   *
   * Возвращает каноническое имя провайдера `'vk'`.
   * @returns `'vk'`
   */
  getProviderName(): VideoProviderName {
    return 'vk'
  }

  /**
   * Returns regions where VK Video is popular.
   *
   * Возвращает регионы популярности VK Видео.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return VK_REGIONS
  }

  /**
   * Unsubscribes events, destroys player if supported, and removes iframe.
   *
   * Отписывает события, уничтожает плеер и удаляет iframe.
   */
  protected destroyPlayer(): void {
    this.pendingPlay = false
    if (this.player) {
      for (const entry of this.handlers) {
        this.player.off?.(entry.eventName, entry.callback)
      }

      this.handlers.length = 0
      this.player.destroy?.()
      this.player = undefined
    }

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
   * Pauses VK playback.
   *
   * Ставит VK на паузу.
   */
  protected executePause(): void {
    this.pendingPlay = false
    if (typeof this.player?.pause === 'function') {
      this.player.pause()
    }
  }

  /**
   * Starts VK playback, deferring until `inited` if player is not ready yet.
   *
   * Запускает воспроизведение VK, откладывая вызов до `inited`, если плеер ещё не готов.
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
   * Requests fullscreen on VK iframe.
   *
   * Запрашивает полноэкранный режим на iframe VK.
   */
  protected async executeRequestFullscreen(): Promise<void> {
    if (this.iframeElement?.requestFullscreen) {
      await this.iframeElement.requestFullscreen()
    }
  }

  /**
   * Seeks VK playback to specified seconds.
   *
   * Перематывает видео VK на указанную секунду.
   * @param seconds target seconds / целевая позиция в секундах
   */
  protected executeSeek(seconds: number): void {
    this.player?.seek(seconds)
  }

  /**
   * Sets VK mute state.
   *
   * Устанавливает беззвучный режим VK.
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
   * Sets VK volume in `[0, 1]`.
   *
   * Устанавливает громкость VK.
   * @param volume normalized volume / нормализованная громкость
   */
  protected executeSetVolume(volume: number): void {
    this.player?.setVolume(volume)
  }

  /**
   * Stops playback and seeks to zero.
   *
   * Останавливает воспроизведение и перематывает в начало.
   */
  protected executeStop(): void {
    this.pendingPlay = false
    if (typeof this.player?.pause === 'function') {
      this.player.pause()
    }
    if (typeof this.player?.seek === 'function') {
      this.player.seek(0)
    }
  }

  /**
   * Syncs state from VK VideoPlayer.
   *
   * Синхронизирует состояние с VK VideoPlayer.
   */
  protected executeSyncState(): void {
    if (!this.player) {
      return
    }

    this.updateTime(this.player.getCurrentTime(), this.player.getDuration())
    this.updateVolume(this.player.getVolume(), this.player.isMuted())
  }

  /**
   * Loads `videoplayer.js`, mounts VK iframe, and wraps it with `VK.VideoPlayer`.
   *
   * Загружает `videoplayer.js`, монтирует iframe VK и инициализирует `VK.VideoPlayer`.
   * @param element container element / контейнер DOM
   * @param revision mount revision / ревизия монтирования
   */
  protected async mountPlayer(element: HTMLElement, revision: number): Promise<void> {
    if (!isDomRuntime()) {
      return
    }

    const vkWindow = window as VkWindow
    await VideoScriptLoader.load(VK_SCRIPT_URL, {
      checkReady: () => Boolean(vkWindow.VK?.VideoPlayer)
    })

    if (revision !== this.revision || this.destroyed) {
      return
    }

    if (!vkWindow.VK?.VideoPlayer) {
      ErrorCenterThrow.on({
        group: 'video',
        code: 'sdkUnavailable',
        message: 'VK SDK failed to expose VK.VideoPlayer.'
      })
    }

    const iframeElement = VideoEmbed.createIframeElement(this.getEmbedAttributes())

    if (!iframeElement) {
      return
    }

    this.iframeElement = iframeElement
    element.replaceChildren(iframeElement)

    const player = vkWindow.VK.VideoPlayer(iframeElement)
    this.player = player
    this.bindPlayerEvents(player)
  }

  /**
   * Parses a VK Video URL.
   *
   * Разбирает URL VK Видео.
   * @param source source URL / URL источника
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoVk.parseUrl(source)
  }

  /**
   * Subscribes to VK VideoPlayer events.
   *
   * Подписывается на события VK VideoPlayer.
   * @param player VK player instance / экземпляр плеера VK
   */
  private bindPlayerEvents(player: VkVideoPlayerInstance): void {
    const subscribe = (eventName: string, callback: VkEventCallback): void => {
      const wrapped: VkEventCallback = (state) => {
        if (this.destroyed || this.player !== player) {
          return
        }

        callback(state)
      }
      this.handlers.push({ eventName, callback: wrapped })
      player.on(eventName, wrapped)
    }

    subscribe('inited', () => {
      player.setVolume(this.config.getVolume())
      if (this.config.isMuted()) {
        player.mute()
      }
      this.executeSyncState()
      const shouldPlay = this.pendingPlay
      this.pendingPlay = false
      this.markReady()
      if (shouldPlay && typeof player.play === 'function') {
        player.play()
      }
    })

    subscribe('started', (state) => {
      const currentTime = typeof state?.time === 'number' && Number.isFinite(state.time) ? state.time : player.getCurrentTime()
      this.updateStatus('playing')
      this.events.emit('play', { currentTime })
    })

    subscribe('resumed', (state) => {
      const currentTime = typeof state?.time === 'number' && Number.isFinite(state.time) ? state.time : player.getCurrentTime()
      this.updateStatus('playing')
      this.events.emit('play', { currentTime })
    })

    subscribe('paused', (state) => {
      const currentTime = typeof state?.time === 'number' && Number.isFinite(state.time) ? state.time : player.getCurrentTime()
      this.updateStatus('paused')
      this.events.emit('pause', { currentTime })
    })

    subscribe('ended', (state) => {
      const currentTime = typeof state?.time === 'number' && Number.isFinite(state.time) ? state.time : player.getCurrentTime()
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime })
    })

    subscribe('timeupdate', (state) => {
      const currentTime = typeof state?.time === 'number' && Number.isFinite(state.time) ? state.time : player.getCurrentTime()
      const duration = typeof state?.duration === 'number' && Number.isFinite(state.duration) ? state.duration : player.getDuration()
      this.updateTime(currentTime, duration)
    })

    subscribe('volumechange', (state) => {
      const volume = typeof state?.volume === 'number' && Number.isFinite(state.volume) ? state.volume : player.getVolume()
      const muted = typeof state?.muted === 'boolean' ? state.muted : player.isMuted()
      this.updateVolume(volume, muted)
    })

    subscribe('error', (state) => {
      this.reportError('vkError', 'VK Video player error.', state)
    })
  }
}
