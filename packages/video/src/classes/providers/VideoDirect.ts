import { isDomRuntime } from '@dxtmisha/functional-basic'
import type {
  VideoCapabilities,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion
} from '../../types/videoTypes'
import { VideoAbstract } from '../Video/VideoAbstract'
import { VideoEmbed } from '../Video/VideoEmbed'

/** Matches known direct video file extensions / Совпадает с расширениями прямых видеофайлов */
const REGEXP_DIRECT_EXTENSION = /\.(?:mp4|webm|ogg|ogv|mov|m4v|m3u8|mpd|3gp)(?:[?#]|$)/i

/** Regions supported by direct video files / Регионы для прямых видеофайлов */
const DIRECT_REGIONS: readonly VideoRegion[] = ['global', 'america', 'europe', 'russia', 'china', 'vietnam']

/** Full capabilities for native HTML5 `<video>` / Полные возможности нативного HTML5 `<video>` */
const DIRECT_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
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
 * Direct HTML5 `<video>` file controller supporting MP4, WebM, OGG, HLS/DASH URLs, `blob:`, and `data:video/`.
 * Accepts either a container element (creates `<video>`) or an existing `HTMLVideoElement`.
 *
 * Контроллер прямого HTML5-видеофайла с поддержкой MP4, WebM, OGG, `blob:` и `data:video/`.
 * Принимает контейнер (создаёт `<video>`) либо существующий `HTMLVideoElement`.
 */
export class VideoDirect extends VideoAbstract {
  /** Mounted native HTML5 video element / Смонтированный нативный элемент `<video>` */
  protected videoElement?: HTMLVideoElement

  /** Whether `<video>` was created by this controller / Создан ли `<video>` этим контроллером */
  protected ownsVideoElement: boolean = false

  /** Stored event listener cleanup callbacks / Функции отписки от событий DOM */
  private cleanupListeners: Array<() => void> = []

  /** Whether initial startTime has been applied / Применено ли начальное время startTime */
  private startTimeApplied: boolean = false

  /** Whether playback was paused at configured endTime / Было ли воспроизведение остановлено на endTime */
  private endTimeReached: boolean = false

  /**
   * Checks whether the source URL looks like a direct video file or media stream URL.
   *
   * Проверяет, похож ли URL на прямой видеофайл или медиапоток.
   * @param source candidate URL / проверяемый URL
   * @returns true if direct video URL / true, если URL является прямым видео
   */
  static canHandleUrl(source: string): boolean {
    const trimmed = source.trim()

    if (!VideoEmbed.isSafeUrl(trimmed, true)) {
      return false
    }

    const lower = trimmed.toLowerCase()
    return lower.startsWith('blob:')
      || lower.startsWith('data:video/')
      || REGEXP_DIRECT_EXTENSION.test(trimmed)
  }

  /**
   * Parses any safe direct video URL (including extension-less signed CDN URLs).
   *
   * Разбирает любой безопасный прямой URL видео (включая подписанные CDN URL без расширения).
   * @param source candidate URL / проверяемый URL
   * @returns parsed metadata or undefined / разобранные метаданные или undefined
   */
  static parseUrl(source: string): VideoParsedSource | undefined {
    const trimmed = source.trim()

    if (!VideoEmbed.isSafeUrl(trimmed, true)) {
      return undefined
    }

    return {
      provider: 'direct',
      videoId: trimmed,
      sourceUrl: trimmed,
      mediaType: 'direct'
    }
  }

  /**
   * Returns full control capabilities for direct HTML5 video.
   *
   * Возвращает полный набор возможностей управления для HTML5-видео.
   * @returns full video capabilities / полные возможности видео
   */
  getCapabilities(): VideoCapabilities {
    return DIRECT_CAPABILITIES
  }

  /**
   * Returns the direct media URL.
   *
   * Возвращает прямой URL медиафайла.
   * @returns direct source URL / прямой URL
   */
  getEmbedUrl(): string {
    return this.parsedSource?.sourceUrl ?? ''
  }

  /**
   * Returns canonical provider name `'direct'`.
   *
   * Возвращает каноническое имя провайдера `'direct'`.
   * @returns `'direct'`
   */
  getProviderName(): VideoProviderName {
    return 'direct'
  }

  /**
   * Returns all regions for direct files.
   *
   * Возвращает все регионы для прямых файлов.
   * @returns supported regions / поддерживаемые регионы
   */
  getRegions(): readonly VideoRegion[] {
    return DIRECT_REGIONS
  }

  /**
   * Returns `<video>` as embed tag.
   *
   * Возвращает тег `'video'` для вставки.
   * @returns `'video'`
   */
  protected getEmbedTag(): 'iframe' | 'video' {
    return 'video'
  }

  /**
   * Unbinds listeners and removes created `<video>` element.
   *
   * Отписывает слушатели и удаляет созданный элемент `<video>`.
   */
  protected destroyPlayer(): void {
    for (const cleanup of this.cleanupListeners) {
      cleanup()
    }

    this.cleanupListeners = []
    this.startTimeApplied = false
    this.endTimeReached = false

    if (this.videoElement) {
      this.videoElement.pause()

      if (this.ownsVideoElement) {
        this.videoElement.removeAttribute('src')
        this.videoElement.remove()
      }
    }

    this.videoElement = undefined
    this.ownsVideoElement = false
  }

  /**
   * Exits fullscreen mode via document API.
   *
   * Выходит из полноэкранного режима через document API.
   */
  protected async executeExitFullscreen(): Promise<void> {
    if (isDomRuntime() && document.fullscreenElement && document.exitFullscreen) {
      await document.exitFullscreen()
    }
  }

  /**
   * Exits Picture-in-Picture mode via document API.
   *
   * Выходит из режима Picture-in-Picture.
   */
  protected async executeExitPictureInPicture(): Promise<void> {
    if (isDomRuntime() && document.pictureInPictureElement && document.exitPictureInPicture) {
      await document.exitPictureInPicture()
    }
  }

  /**
   * Pauses native video playback.
   *
   * Ставит нативное видео на паузу.
   */
  protected executePause(): void {
    this.videoElement?.pause()
  }

  /**
   * Starts native video playback.
   *
   * Запускает воспроизведение нативного видео.
   */
  protected async executePlay(): Promise<void> {
    if (!this.videoElement) {
      return
    }

    try {
      await this.videoElement.play()
    } catch (error) {
      const errorName = error instanceof Error ? error.name : ''
      if (errorName === 'NotAllowedError' || errorName === 'AbortError') {
        return
      }
      throw error
    }
  }

  /**
   * Enters fullscreen mode on the video element.
   *
   * Запрашивает полноэкранный режим на элементе видео.
   */
  protected async executeRequestFullscreen(): Promise<void> {
    if (this.videoElement?.requestFullscreen) {
      await this.videoElement.requestFullscreen()
    }
  }

  /**
   * Enters Picture-in-Picture mode on the video element.
   *
   * Запрашивает режим Picture-in-Picture.
   */
  protected async executeRequestPictureInPicture(): Promise<void> {
    if (this.videoElement?.requestPictureInPicture) {
      await this.videoElement.requestPictureInPicture()
    }
  }

  /**
   * Seeks native video to specified seconds.
   *
   * Перематывает нативное видео на указанную секунду.
   * @param seconds target seconds / целевые секунды
   */
  protected executeSeek(seconds: number): void {
    this.endTimeReached = false
    if (this.videoElement) {
      this.videoElement.currentTime = seconds
    }
  }

  /**
   * Sets native video loop flag.
   *
   * Устанавливает повтор нативного видео.
   * @param loop loop flag / флаг повтора
   */
  protected executeSetLoop(loop: boolean): void {
    if (this.videoElement) {
      this.videoElement.loop = loop
    }
  }

  /**
   * Sets native video mute state.
   *
   * Устанавливает беззвучный режим нативного видео.
   * @param muted muted flag / флаг без звука
   */
  protected executeSetMuted(muted: boolean): void {
    if (this.videoElement) {
      this.videoElement.muted = muted
    }
  }

  /**
   * Sets native video playback rate.
   *
   * Устанавливает скорость воспроизведения нативного видео.
   * @param rate playback speed multiplier / скорость воспроизведения
   */
  protected executeSetPlaybackRate(rate: number): void {
    if (this.videoElement) {
      this.videoElement.playbackRate = rate
    }
  }

  /**
   * Sets native video volume.
   *
   * Устанавливает громкость нативного видео.
   * @param volume normalized volume in `[0, 1]` / громкость в `[0, 1]`
   */
  protected executeSetVolume(volume: number): void {
    if (this.videoElement) {
      this.videoElement.volume = volume
    }
  }

  /**
   * Stops playback and rewinds to start.
   *
   * Останавливает воспроизведение и сбрасывает позицию в начало.
   */
  protected executeStop(): void {
    this.endTimeReached = false
    if (this.videoElement) {
      this.videoElement.pause()
      this.videoElement.currentTime = 0
    }
  }

  /**
   * Reads fresh state properties from the `<video>` element.
   *
   * Считывает актуальное состояние с элемента `<video>`.
   */
  protected executeSyncState(): void {
    if (!this.videoElement) {
      return
    }

    const videoElement = this.videoElement
    const bufferedEnd = this.getBufferedEnd(videoElement)
    this.updateTime(videoElement.currentTime, videoElement.duration, bufferedEnd)
    this.updateVolume(videoElement.volume, videoElement.muted)
    this.updatePlaybackRate(videoElement.playbackRate)
    this.state.setLoop(videoElement.loop)
  }

  /**
   * Mounts or attaches to an `HTMLVideoElement` and binds all native playback listeners.
   *
   * Монтирует или подключается к `HTMLVideoElement` и привязывает нативные слушатели.
   * @param element container element or existing `HTMLVideoElement` / контейнер или элемент `<video>`
   */
  protected mountPlayer(element: HTMLElement): void {
    if (!isDomRuntime()) {
      return
    }

    this.startTimeApplied = false
    this.endTimeReached = false

    const isExistingVideo = element.tagName.toLowerCase() === 'video'
    const videoElement = isExistingVideo
      ? (element as HTMLVideoElement)
      : document.createElement('video')

    this.ownsVideoElement = !isExistingVideo
    this.videoElement = videoElement

    const attributes = this.getEmbedAttributes()

    for (const [name, value] of Object.entries(attributes)) {
      if (name === 'src' || value === undefined) {
        continue
      }

      if (value === false) {
        videoElement.removeAttribute(name)
      } else if (value === true) {
        videoElement.setAttribute(name, '')
      } else {
        videoElement.setAttribute(name, value)
      }
    }

    videoElement.src = this.getEmbedUrl()
    videoElement.volume = this.config.getVolume()
    videoElement.muted = this.config.isMuted()
    videoElement.loop = this.config.isLoop()
    videoElement.playbackRate = this.config.getPlaybackRate()

    const startTime = this.config.getStartTime()
    if (startTime !== undefined && startTime > 0 && videoElement.readyState >= 1) {
      videoElement.currentTime = startTime
      this.startTimeApplied = true
    }

    this.bindVideoListeners(videoElement)

    if (this.ownsVideoElement) {
      element.replaceChildren(videoElement)
    }

    this.markReady()

    if (this.config.isAutoplay()) {
      void this.play()
    }
  }

  /**
   * Parses direct source URL.
   *
   * Разбирает прямой URL источника.
   * @param source source URL / URL источника
   * @returns parsed source or undefined / метаданные или undefined
   */
  protected parseSource(source: string): VideoParsedSource | undefined {
    return VideoDirect.parseUrl(source)
  }

  /**
   * Reads the latest buffered range end offset from `<video>`.
   *
   * Возвращает конец последнего буферизованного диапазона.
   * @param videoElement video element / элемент видео
   * @returns buffered end seconds / конец буферизации в секундах
   */
  private getBufferedEnd(videoElement: HTMLVideoElement): number {
    try {
      if (videoElement.buffered && videoElement.buffered.length > 0) {
        return videoElement.buffered.end(videoElement.buffered.length - 1)
      }
    } catch {
      return 0
    }

    return 0
  }

  /**
   * Attaches all native HTML5 media events and records cleanup callbacks.
   *
   * Привязывает нативные события HTML5 `<video>` и сохраняет функции отписки.
   * @param videoElement target video element / целевой элемент `<video>`
   */
  private bindVideoListeners(videoElement: HTMLVideoElement): void {
    const addListener = (target: EventTarget, eventName: string, handler: EventListener): void => {
      const wrapped: EventListener = (event) => {
        if (this.destroyed || this.videoElement !== videoElement) {
          return
        }

        handler(event)
      }
      target.addEventListener(eventName, wrapped)
      this.cleanupListeners.push(() => target.removeEventListener(eventName, wrapped))
    }

    addListener(videoElement, 'loadedmetadata', () => {
      const startTime = this.config.getStartTime()
      if (!this.startTimeApplied && startTime !== undefined && startTime > 0) {
        this.startTimeApplied = true
        videoElement.currentTime = startTime
      }
      this.updateTime(videoElement.currentTime, videoElement.duration, this.getBufferedEnd(videoElement))
    })

    addListener(videoElement, 'play', () => {
      this.updateStatus('playing')
      this.events.emit('play', { currentTime: videoElement.currentTime })
    })

    addListener(videoElement, 'pause', () => {
      if (!videoElement.ended) {
        this.updateStatus('paused')
        this.events.emit('pause', { currentTime: videoElement.currentTime })
      }
    })

    addListener(videoElement, 'waiting', () => {
      this.updateStatus('buffering')
    })

    addListener(videoElement, 'playing', () => {
      this.updateStatus('playing')
    })

    addListener(videoElement, 'ended', () => {
      this.updateStatus('ended')
      this.events.emit('ended', { currentTime: videoElement.currentTime })
    })

    addListener(videoElement, 'timeupdate', () => {
      const endTime = this.config.getEndTime()
      if (endTime !== undefined && endTime > 0) {
        if (videoElement.currentTime < endTime) {
          this.endTimeReached = false
        } else if (!this.endTimeReached && !videoElement.paused) {
          this.endTimeReached = true
          videoElement.pause()
        }
      }
      this.updateTime(videoElement.currentTime, videoElement.duration, this.getBufferedEnd(videoElement))
    })

    addListener(videoElement, 'progress', () => {
      this.state.setBuffered(this.getBufferedEnd(videoElement))
    })

    addListener(videoElement, 'durationchange', () => {
      this.updateTime(videoElement.currentTime, videoElement.duration, this.getBufferedEnd(videoElement))
    })

    addListener(videoElement, 'volumechange', () => {
      this.updateVolume(videoElement.volume, videoElement.muted)
    })

    addListener(videoElement, 'ratechange', () => {
      this.updatePlaybackRate(videoElement.playbackRate)
    })

    addListener(videoElement, 'seeked', () => {
      this.state.setCurrentTime(videoElement.currentTime)
      this.events.emit('seeked', { currentTime: videoElement.currentTime })
    })

    addListener(videoElement, 'error', () => {
      this.reportError('mediaError', 'Direct HTML5 video playback error.', videoElement.error)
    })

    addListener(document, 'fullscreenchange', () => {
      const active = document.fullscreenElement === videoElement
      if (this.state.isFullscreen() !== active) {
        this.state.setFullscreen(active)
        this.events.emit('fullscreenchange', { fullscreen: active })
      }
    })
  }
}
