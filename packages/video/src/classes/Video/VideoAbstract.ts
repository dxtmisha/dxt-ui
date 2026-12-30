import { ErrorCenter, isDomRuntime, isObjectNotArray, isString, type ErrorCenterInstance } from '@dxtmisha/functional-basic'
import type {
  VideoCapabilities,
  VideoCapabilityKey,
  VideoEmbedDescriptor,
  VideoEmbedOptions,
  VideoEventListener,
  VideoEventName,
  VideoOptions,
  VideoParsedSource,
  VideoProviderName,
  VideoRegion,
  VideoStateSnapshot,
  VideoStatus
} from '../../types/videoTypes'
import { VideoConfig } from './VideoConfig'
import { VideoEmbed } from './VideoEmbed'
import { VideoEvents } from './VideoEvents'
import { VideoState } from './VideoState'

/** Default empty capabilities for embed-only players / Возможности по умолчанию для плееров без API */
export const VIDEO_EMBED_ONLY_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
  control: false,
  play: false,
  pause: false,
  stop: false,
  seek: false,
  volume: false,
  mute: false,
  playbackRate: false,
  loop: false,
  fullscreen: false,
  pictureInPicture: false,
  hideControls: false
})

/**
 * Abstract base class for all video player controllers (direct files, API-controlled hostings,
 * and standard embed-only hostings).
 *
 * Provides a unified headless API for checking whether programmatic control is available (`isControl()`),
 * controlling playback when supported, or generating safe embed markup (`getEmbedCode()`) otherwise.
 *
 * Абстрактный базовый класс для всех контроллеров видео (прямые файлы, хостинги с API управления
 * и хостинги со стандартным встраиваемым плеером).
 *
 * Предоставляет единый headless-API для проверки доступности управления (`isControl()`),
 * управления воспроизведением при его поддержке и генерации безопасного кода вставки (`getEmbedCode()`).
 */
export abstract class VideoAbstract {
  /** Original video source string / Исходная строка источника видео */
  protected readonly source: string

  /** Target container or media element / Целевой контейнер или медиа-элемент */
  protected element?: HTMLElement

  /** Normalized configuration manager / Менеджер нормализованной конфигурации */
  protected readonly config: VideoConfig

  /** Runtime playback state manager / Менеджер состояния воспроизведения */
  protected readonly state: VideoState

  /** Typed event emitter / Типизированный эмиттер событий */
  protected readonly events: VideoEvents

  /** Centralized error reporter / Централизованный обработчик ошибок */
  protected readonly errorCenter: ErrorCenterInstance

  /** Parsed metadata extracted from source URL / Разобранные метаданные источника */
  protected readonly parsedSource?: VideoParsedSource

  /** Whether player is currently mounted / Смонтирован ли плеер */
  protected mounted: boolean = false

  /** Whether controller has been destroyed / Уничтожен ли контроллер */
  protected destroyed: boolean = false

  /** Revision counter discarding stale async mounts / Счётчик ревизий для отмены устаревших асинхронных инициализаций */
  protected revision: number = 0

  /** Active mount promise deduplicating concurrent calls / Текущий промис монтирования */
  protected mountPromise?: Promise<void>

  /** Timer ID for periodic timeupdate polling / Идентификатор таймера опроса текущего времени */
  private timePollingTimer?: ReturnType<typeof setInterval>

  /**
   * Constructor initializes configuration, state, events, and source parsing.
   *
   * Конструктор инициализирует конфигурацию, состояние, события и разбор источника.
   * @param source video URL or direct file URL / URL видео или прямой ссылки на файл
   * @param element optional target DOM element / опциональный целевой DOM-элемент
   * @param options video controller options / опции контроллера видео
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    source: string,
    element?: HTMLElement,
    options: VideoOptions = {},
    errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
    this.source = source.trim()
    this.element = element
    this.errorCenter = errorCenter
    this.config = new VideoConfig(options)
    this.events = new VideoEvents(errorCenter)
    this.state = new VideoState({
      volume: this.config.getVolume(),
      muted: this.config.isMuted(),
      playbackRate: this.config.getPlaybackRate(),
      loop: this.config.isLoop()
    })
    this.parsedSource = this.parseSource(this.source)
  }

  /**
   * Checks whether programmatic control API is available for this video source.
   * If `false`, call `getEmbedCode()` (or `getEmbedDescriptor()`) to insert the standard player.
   *
   * Проверяет, доступен ли программный API управления для данного видео.
   * Если `false`, используйте `getEmbedCode()` (или `getEmbedDescriptor()`) для вставки стандартного плеера.
   * @returns true if programmatic control is available / true, если управление доступно
   */
  isControl(): boolean {
    return this.getCapabilities().control
  }

  /**
   * Checks whether the controller has been destroyed.
   *
   * Проверяет, уничтожен ли контроллер.
   * @returns true if destroyed / true, если контроллер уничтожен
   */
  isDestroyed(): boolean {
    return this.destroyed
  }

  /**
   * Checks whether playback has ended.
   *
   * Проверяет, завершено ли воспроизведение.
   * @returns true if ended / true, если воспроизведение завершено
   */
  isEnded(): boolean {
    return this.state.isEnded()
  }

  /**
   * Checks whether fullscreen mode is active.
   *
   * Проверяет, активен ли полноэкранный режим.
   * @returns fullscreen state / состояние полноэкранного режима
   */
  isFullscreen(): boolean {
    return this.state.isFullscreen()
  }

  /**
   * Checks whether looping playback is enabled.
   *
   * Проверяет, включён ли повтор воспроизведения.
   * @returns loop state / состояние повтора
   */
  isLoop(): boolean {
    return this.state.isLoop()
  }

  /**
   * Checks whether the player is mounted into a DOM element.
   *
   * Проверяет, смонтирован ли плеер в DOM-элемент.
   * @returns true if mounted / true, если смонтирован
   */
  isMounted(): boolean {
    return this.mounted
  }

  /**
   * Checks whether audio output is muted.
   *
   * Проверяет, отключён ли звук.
   * @returns muted state / состояние без звука
   */
  isMuted(): boolean {
    return this.state.isMuted()
  }

  /**
   * Checks whether playback is paused or inactive.
   *
   * Проверяет, поставлено ли видео на паузу.
   * @returns true if paused / true, если не воспроизводится
   */
  isPaused(): boolean {
    return this.state.isPaused()
  }

  /**
   * Checks whether playback is currently active.
   *
   * Проверяет, идёт ли воспроизведение.
   * @returns true if playing / true, если воспроизводится
   */
  isPlaying(): boolean {
    return this.state.isPlaying()
  }

  /**
   * Checks whether the player is initialized and ready.
   *
   * Проверяет, готов ли плеер к работе.
   * @returns true if ready / true, если плеер готов
   */
  isReady(): boolean {
    return this.state.isReady()
  }

  /**
   * Checks whether the source URL was successfully parsed for this provider.
   *
   * Проверяет, успешно ли разобран исходный URL для данного провайдера.
   * @returns true if source metadata is valid / true, если источник валиден
   */
  isValid(): boolean {
    return this.parsedSource !== undefined
  }

  /**
   * Checks whether a specific player capability is supported.
   *
   * Проверяет поддержку конкретной возможности управления плеером.
   * @param capability capability key / ключ возможности
   * @returns true if supported / true, если возможность поддерживается
   */
  hasCapability(capability: VideoCapabilityKey): boolean {
    return this.getCapabilities()[capability]
  }

  /**
   * Returns buffered end position in seconds.
   *
   * Возвращает позицию буферизации в секундах.
   * @returns buffered seconds / секунды буферизации
   */
  getBuffered(): number {
    return this.state.getBuffered()
  }

  /**
   * Returns player control capabilities for this source.
   *
   * Возвращает объект доступных возможностей управления плеером.
   * @returns capability flags / флаги возможностей
   */
  abstract getCapabilities(): VideoCapabilities

  /**
   * Returns the configuration manager instance.
   *
   * Возвращает менеджер конфигурации.
   * @returns VideoConfig instance / экземпляр VideoConfig
   */
  getConfig(): VideoConfig {
    return this.config
  }

  /**
   * Returns current playback time in seconds.
   *
   * Возвращает текущую позицию воспроизведения в секундах.
   * @returns current time in seconds / текущее время в секундах
   */
  getCurrentTime(): number {
    return this.state.getCurrentTime()
  }

  /**
   * Returns total media duration in seconds.
   *
   * Возвращает общую длительность видео в секундах.
   * @returns duration in seconds / длительность в секундах
   */
  getDuration(): number {
    return this.state.getDuration()
  }

  /**
   * Returns the target DOM element bound to this controller.
   *
   * Возвращает привязанный DOM-элемент.
   * @returns DOM element or undefined / DOM-элемент или undefined
   */
  getElement(): HTMLElement | undefined {
    return this.element
  }

  /**
   * Returns normalized safe HTML attributes for embedding this video.
   *
   * Возвращает нормализованные безопасные HTML-атрибуты для вставки видео.
   * @param options optional embed attribute overrides / опциональные переопределения атрибутов
   * @returns attributes record / словарь атрибутов
   */
  getEmbedAttributes(options?: VideoEmbedOptions): Record<string, string | boolean | undefined> {
    const configEmbed = this.config.getEmbed()
    const mergedOptions: VideoEmbedOptions = {
      ...configEmbed,
      ...(options
        ? Object.fromEntries(Object.entries(options).filter(([, value]) => value !== undefined))
        : undefined),
      attributes: {
        ...configEmbed?.attributes,
        ...options?.attributes
      }
    }
    const embedUrl = this.getEmbedUrl()

    if (this.getEmbedTag() === 'video') {
      return VideoEmbed.buildVideoAttributes(embedUrl, this.config, mergedOptions)
    }

    return VideoEmbed.buildIframeAttributes(
      embedUrl,
      mergedOptions,
      this.getDefaultEmbedAttributes()
    )
  }

  /**
   * Returns safe HTML embed markup (`<iframe>` or `<video>`) for inserting this video directly.
   * Intended as the standard fallback when `isControl()` returns `false` or for SSR rendering.
   *
   * Возвращает безопасный HTML-код для вставки (`<iframe>` или `<video>`).
   * Используется как стандартный резервный способ, если `isControl()` вернул `false`, а также для SSR.
   * @param options optional embed attribute overrides / опциональные переопределения атрибутов
   * @returns HTML embed string / HTML-строка для вставки
   */
  getEmbedCode(options?: VideoEmbedOptions): string {
    return this.getEmbedDescriptor(options).html
  }

  /**
   * Returns full embed descriptor (`tag`, `url`, `attributes`, `html`).
   *
   * Возвращает полный дескриптор вставки (`tag`, `url`, `attributes`, `html`).
   * @param options optional embed attribute overrides / опциональные переопределения атрибутов
   * @returns embed descriptor / дескриптор вставки
   */
  getEmbedDescriptor(options?: VideoEmbedOptions): VideoEmbedDescriptor {
    const tag = this.getEmbedTag()
    const url = this.getEmbedUrl()
    const attributes = this.getEmbedAttributes(options)
    const html = VideoEmbed.buildHtml(tag, attributes)

    return {
      tag,
      url,
      attributes,
      html
    }
  }

  /**
   * Returns the normalized embed or media URL for this video.
   *
   * Возвращает нормализованный URL вставки или медиафайла.
   * @returns embed or media URL / URL вставки или медиафайла
   */
  abstract getEmbedUrl(): string

  /**
   * Returns the typed event emitter instance.
   *
   * Возвращает экземпляр эмиттера событий.
   * @returns VideoEvents instance / экземпляр VideoEvents
   */
  getEvents(): VideoEvents {
    return this.events
  }

  /**
   * Returns parsed source metadata, if source URL matched this provider.
   *
   * Возвращает разобранные метаданные источника, если URL соответствует провайдеру.
   * @returns parsed source or undefined / разобранные метаданные или undefined
   */
  getInfo(): VideoParsedSource | undefined {
    return this.parsedSource
  }

  /**
   * Returns current playback speed multiplier.
   *
   * Возвращает текущую скорость воспроизведения.
   * @returns playback rate / скорость воспроизведения
   */
  getPlaybackRate(): number {
    return this.state.getPlaybackRate()
  }

  /**
   * Returns the configured poster URL or a deterministic provider thumbnail URL if available.
   *
   * Возвращает заданный URL обложки или детерминированный URL превью провайдера, если он доступен.
   * @returns poster image URL or undefined / URL обложки или undefined
   */
  getPosterUrl(): string | undefined {
    const configured = this.config.getPoster()
    return configured && VideoEmbed.isSafeUrl(configured) ? configured : undefined
  }

  /**
   * Returns the canonical provider identifier.
   *
   * Возвращает канонический идентификатор провайдера.
   * @returns provider name / имя провайдера
   */
  abstract getProviderName(): VideoProviderName

  /**
   * Returns geographic regions associated with this provider.
   *
   * Возвращает регионы популярности данного провайдера.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return ['global']
  }

  /**
   * Returns the original normalized video source string.
   *
   * Возвращает исходную нормализованную строку источника видео.
   * @returns source URL string / строка исходного URL
   */
  getSource(): string {
    return this.source
  }

  /**
   * Returns an immutable snapshot of current playback state.
   *
   * Возвращает неизменяемый снимок текущего состояния воспроизведения.
   * @returns state snapshot / снимок состояния
   */
  getState(): VideoStateSnapshot {
    return this.state.getSnapshot()
  }

  /**
   * Returns current lifecycle status.
   *
   * Возвращает текущий статус жизненного цикла.
   * @returns playback status / статус воспроизведения
   */
  getStatus(): VideoStatus {
    return this.state.getStatus()
  }

  /**
   * Returns the extracted video identifier, if available.
   *
   * Возвращает извлечённый идентификатор видео, если он доступен.
   * @returns video ID or undefined / идентификатор видео или undefined
   */
  getVideoId(): string | undefined {
    return this.parsedSource?.videoId
  }

  /**
   * Returns normalized volume level in `[0, 1]`.
   *
   * Возвращает нормализованный уровень громкости в `[0, 1]`.
   * @returns volume level / уровень громкости
   */
  getVolume(): number {
    return this.state.getVolume()
  }

  /**
   * Moves the player to a different DOM element and remounts if needed.
   *
   * Переносит плеер в другой DOM-элемент и перемонтирует его при необходимости.
   * @param element target DOM element / целевой DOM-элемент
   */
  async setElement(element?: HTMLElement): Promise<void> {
    if (element === this.element) {
      return
    }

    this.revision += 1
    this.mountPromise = undefined
    this.stopTimePolling()

    if (this.mounted) {
      await this.destroyPlayer()
      this.mounted = false
      this.state.setReady(false)
      this.updateStatus('idle')
    }

    this.element = element

    if (element && !this.destroyed) {
      await this.mount(element)
    }
  }

  /**
   * Enables or disables looping playback.
   *
   * Включает или отключает повтор воспроизведения.
   * @param loop loop flag / флаг повтора
   */
  async setLoop(loop: boolean): Promise<void> {
    await this.runControlAction('loop', async () => {
      await this.executeSetLoop(loop)
      this.config.setLoop(loop)
      this.state.setLoop(loop)
    })
  }

  /**
   * Mutes or unmutes audio output.
   *
   * Включает или выключает звук.
   * @param muted muted flag / флаг без звука
   */
  async setMuted(muted: boolean): Promise<void> {
    await this.runControlAction('mute', async () => {
      await this.executeSetMuted(muted)
      this.config.setMuted(muted)
      this.updateVolume(this.state.getVolume(), muted)
    })
  }

  /**
   * Updates playback speed multiplier.
   *
   * Изменяет скорость воспроизведения.
   * @param rate playback speed multiplier / множитель скорости воспроизведения
   */
  async setPlaybackRate(rate: number): Promise<void> {
    if (!Number.isFinite(rate) || rate <= 0) {
      return
    }

    await this.runControlAction('playbackRate', async () => {
      const clampedRate = Math.min(16, Math.max(0.1, rate))
      await this.executeSetPlaybackRate(clampedRate)
      this.config.setPlaybackRate(clampedRate)
      this.updatePlaybackRate(clampedRate)
    })
  }

  /**
   * Updates normalized volume level in `[0, 1]`.
   * Does not alter `muted` state implicitly so state stays consistent with the underlying player.
   *
   * Изменяет нормализованный уровень громкости в `[0, 1]`.
   * Не изменяет неявно флаг `muted`, чтобы состояние оставалось согласованным с плеером.
   * @param volume volume level in `[0, 1]` / уровень громкости в `[0, 1]`
   */
  async setVolume(volume: number): Promise<void> {
    if (!Number.isFinite(volume)) {
      return
    }

    await this.runControlAction('volume', async () => {
      const clampedVolume = Math.min(1, Math.max(0, volume))
      await this.executeSetVolume(clampedVolume)
      this.config.setVolume(clampedVolume)
      this.updateVolume(clampedVolume, this.state.isMuted())
    })
  }

  /**
   * Destroys the player instance, clears timers, and releases DOM/SDK resources.
   *
   * Уничтожает экземпляр плеера, останавливает таймеры и освобождает ресурсы DOM/SDK.
   */
  async destroy(): Promise<void> {
    if (this.destroyed) {
      return
    }

    this.destroyed = true
    this.revision += 1
    this.mountPromise = undefined
    this.stopTimePolling()

    try {
      await this.destroyPlayer()
    } catch (error) {
      this.reportError('destroyError', 'Failed to destroy video player cleanly.', error)
    }

    this.mounted = false
    this.state.setReady(false)
    this.events.emit('destroy', undefined)
    this.events.clear()
  }

  /**
   * Requests exit from fullscreen mode when supported.
   *
   * Выходит из полноэкранного режима при его поддержке.
   */
  async exitFullscreen(): Promise<void> {
    await this.runControlAction('fullscreen', async () => {
      await this.executeExitFullscreen()
    })
  }

  /**
   * Requests exit from Picture-in-Picture mode when supported.
   *
   * Выходит из режима Picture-in-Picture при его поддержке.
   */
  async exitPictureInPicture(): Promise<void> {
    await this.runControlAction('pictureInPicture', async () => {
      await this.executeExitPictureInPicture()
    })
  }

  /**
   * Mounts and initializes the player inside the target DOM element.
   * Deduplicates concurrent calls and safely discards stale async results after `destroy()`.
   *
   * Монтирует и инициализирует плеер в целевом DOM-элементе.
   * Дедуплицирует параллельные вызовы и безопасно отбрасывает устаревший результат после `destroy()`.
   * @param element optional target DOM element overriding the constructor element / опциональный целевой элемент
   */
  async mount(element?: HTMLElement): Promise<void> {
    if (element !== undefined) {
      this.element = element
    }

    if (this.destroyed || !this.element || this.mounted || !isDomRuntime()) {
      return
    }

    if (!this.isValid()) {
      this.reportError('invalidSource', `Invalid video source for provider "${this.getProviderName()}".`, {
        source: this.source
      })
      return
    }

    if (!this.mountPromise) {
      const targetElement = this.element
      const currentRevision = this.revision
      const promise = (async () => {
        this.updateStatus('loading')

        try {
          await this.mountPlayer(targetElement, currentRevision)

          if (currentRevision !== this.revision || this.destroyed) {
            return
          }

          this.mounted = true
        } catch (error) {
          if (currentRevision === this.revision && !this.destroyed) {
            this.reportError('mountError', `Failed to mount video player "${this.getProviderName()}".`, error)
          }
        }
      })().finally(() => {
        if (this.mountPromise === promise) {
          this.mountPromise = undefined
        }
      })

      this.mountPromise = promise
    }

    return this.mountPromise
  }

  /**
   * Mutes audio output when supported.
   *
   * Отключает звук при поддержке управления.
   */
  async mute(): Promise<void> {
    await this.setMuted(true)
  }

  /**
   * Unsubscribes a listener from a player event.
   *
   * Отписывает слушатель от события плеера.
   * @param eventName event identifier / имя события
   * @param listener listener callback / функция-слушатель
   * @returns current instance / текущий экземпляр
   */
  off<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): this {
    this.events.off(eventName, listener)
    return this
  }

  /**
   * Subscribes a listener to a player event and returns an unsubscribe function.
   *
   * Подписывает слушатель на событие плеера и возвращает функцию отписки.
   * @param eventName event identifier / имя события
   * @param listener listener callback / функция-слушатель
   * @returns unsubscribe callback / функция отписки
   */
  on<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void {
    return this.events.on(eventName, listener)
  }

  /**
   * Subscribes a one-time listener to a player event and returns an unsubscribe function.
   *
   * Подписывает одноразовый слушатель на событие плеера и возвращает функцию отписки.
   * @param eventName event identifier / имя события
   * @param listener listener callback / функция-слушатель
   * @returns unsubscribe callback / функция отписки
   */
  once<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void {
    return this.events.once(eventName, listener)
  }

  /**
   * Pauses playback when supported.
   *
   * Ставит воспроизведение на паузу при поддержке управления.
   */
  async pause(): Promise<void> {
    await this.runControlAction('pause', async () => {
      await this.executePause()
    })
  }

  /**
   * Starts or resumes playback when supported.
   *
   * Запускает или возобновляет воспроизведение при поддержке управления.
   */
  async play(): Promise<void> {
    await this.runControlAction('play', async () => {
      await this.executePlay()
    })
  }

  /**
   * Requests fullscreen mode when supported.
   *
   * Запрашивает полноэкранный режим при его поддержке.
   */
  async requestFullscreen(): Promise<void> {
    await this.runControlAction('fullscreen', async () => {
      await this.executeRequestFullscreen()
    })
  }

  /**
   * Requests Picture-in-Picture mode when supported.
   *
   * Запрашивает режим Picture-in-Picture при его поддержке.
   */
  async requestPictureInPicture(): Promise<void> {
    await this.runControlAction('pictureInPicture', async () => {
      await this.executeRequestPictureInPicture()
    })
  }

  /**
   * Seeks playback to the specified offset in seconds when supported.
   *
   * Перематывает воспроизведение на указанную секунду при поддержке управления.
   * @param seconds target offset in seconds / целевая позиция в секундах
   */
  async seek(seconds: number): Promise<void> {
    if (!Number.isFinite(seconds)) {
      return
    }

    await this.runControlAction('seek', async () => {
      const targetSeconds = Math.max(0, seconds)
      await this.executeSeek(targetSeconds)
      this.state.setCurrentTime(targetSeconds)
      this.events.emit('seeked', { currentTime: targetSeconds })
    })
  }

  /**
   * Stops playback and resets position to zero when supported.
   *
   * Останавливает воспроизведение и сбрасывает позицию в начало при поддержке управления.
   */
  async stop(): Promise<void> {
    await this.runControlAction('stop', async () => {
      await this.executeStop()
      this.state.setCurrentTime(0)
      this.updateStatus('paused')
      this.events.emit('stop', { currentTime: 0 })
    })
  }

  /**
   * Pulls fresh playback state from the underlying player SDK, if available.
   *
   * Синхронизирует состояние воспроизведения с нижележащим SDK плеера.
   * @returns current state snapshot / текущий снимок состояния
   */
  async syncState(): Promise<VideoStateSnapshot> {
    if (this.mounted && !this.destroyed && this.isControl()) {
      try {
        await this.executeSyncState()
      } catch (error) {
        this.reportError('syncError', `Failed to sync state for "${this.getProviderName()}".`, error)
      }
    }

    return this.getState()
  }

  /**
   * Resolves a poster/thumbnail URL synchronously via `getPosterUrl()` or asynchronously
   * through the provider's official public oEmbed endpoint in browser runtimes.
   * Returns `undefined` silently when unavailable or blocked by network/CORS.
   *
   * Разрешает URL обложки синхронно через `getPosterUrl()` либо асинхронно через
   * официальный публичный oEmbed-эндпоинт провайдера в браузере.
   * Возвращает `undefined` без ошибки при недоступности или сетевых ограничениях.
   * @returns resolved poster URL or undefined / URL обложки или undefined
   */
  async fetchPosterUrl(): Promise<string | undefined> {
    const directPoster = this.getPosterUrl()
    if (directPoster) {
      return directPoster
    }

    const oembedUrl = this.getOembedUrl()
    if (!oembedUrl || !isDomRuntime() || typeof fetch !== 'function') {
      return undefined
    }

    const controller = typeof AbortController === 'function' ? new AbortController() : undefined
    const timeoutId = controller
      ? setTimeout(() => controller.abort(), 4000)
      : undefined

    try {
      const response = await fetch(oembedUrl, {
        signal: controller?.signal
      })

      if (!response.ok) {
        return undefined
      }

      const payload: unknown = await response.json()
      if (!isObjectNotArray(payload)) {
        return undefined
      }

      const thumbnail = (payload as Record<string, unknown>).thumbnail_url
      if (isString(thumbnail) && VideoEmbed.isSafeUrl(thumbnail)) {
        return thumbnail
      }

      return undefined
    } catch {
      return undefined
    } finally {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId)
      }
    }
  }

  /**
   * Toggles between play and pause when supported.
   *
   * Переключает между воспроизведением и паузой при поддержке управления.
   */
  async toggle(): Promise<void> {
    if (this.isPlaying()) {
      await this.pause()
    } else {
      await this.play()
    }
  }

  /**
   * Unmutes audio output when supported.
   *
   * Включает звук при поддержке управления.
   */
  async unmute(): Promise<void> {
    await this.setMuted(false)
  }

  /**
   * Returns default provider-specific iframe attributes.
   *
   * Возвращает стандартные атрибуты iframe для конкретного провайдера.
   * @returns default attributes map / словарь атрибутов по умолчанию
   */
  protected getDefaultEmbedAttributes(): Record<string, string | boolean | undefined> {
    return {}
  }

  /**
   * Returns HTML tag used for embedding (`'iframe'` by default, `'video'` for direct files).
   *
   * Возвращает HTML-тег для вставки (`'iframe'` по умолчанию, `'video'` для прямых файлов).
   * @returns embed tag name / имя тега вставки
   */
  protected getEmbedTag(): 'iframe' | 'video' {
    return 'iframe'
  }

  /**
   * Returns optional official public oEmbed endpoint URL used for async poster lookup.
   *
   * Возвращает опциональный официальный URL oEmbed-эндпоинта для асинхронного получения обложки.
   * @returns oEmbed URL or undefined / URL oEmbed или undefined
   */
  protected getOembedUrl(): string | undefined {
    return undefined
  }

  /**
   * Updates playback rate in state and emits `'ratechange'`.
   *
   * Обновляет скорость воспроизведения и генерирует событие `'ratechange'`.
   * @param playbackRate new playback rate / новая скорость воспроизведения
   */
  protected updatePlaybackRate(playbackRate: number): void {
    if (this.state.getPlaybackRate() !== playbackRate) {
      this.state.setPlaybackRate(playbackRate)
      this.events.emit('ratechange', { playbackRate: this.state.getPlaybackRate() })
    }
  }

  /**
   * Updates lifecycle status and emits `'statechange'` (plus `'buffering'` transitions).
   *
   * Обновляет статус жизненного цикла и генерирует `'statechange'` (и переходы `'buffering'`).
   * @param status new playback status / новый статус воспроизведения
   */
  protected updateStatus(status: VideoStatus): void {
    const previousStatus = this.state.getStatus()

    if (previousStatus === status) {
      return
    }

    this.state.setStatus(status)
    this.events.emit('statechange', { status, previousStatus })

    if (status === 'buffering') {
      this.events.emit('buffering', { active: true })
    } else if (previousStatus === 'buffering') {
      this.events.emit('buffering', { active: false })
    }
  }

  /**
   * Updates time, duration, and buffered progress in state and emits corresponding events.
   *
   * Обновляет текущее время, длительность и буферизацию и генерирует соответствующие события.
   * @param currentTime current time in seconds / текущее время в секундах
   * @param duration optional total duration in seconds / опциональная длительность в секундах
   * @param buffered optional buffered position in seconds / опциональная позиция буферизации в секундах
   */
  protected updateTime(currentTime: number, duration?: number, buffered?: number): void {
    this.state.setCurrentTime(currentTime)

    if (duration !== undefined && Number.isFinite(duration) && duration >= 0) {
      if (this.state.getDuration() !== duration) {
        this.state.setDuration(duration)
        this.events.emit('durationchange', { duration })
      }
    }

    if (buffered !== undefined && Number.isFinite(buffered) && buffered >= 0) {
      this.state.setBuffered(buffered)
    }

    this.events.emit('timeupdate', {
      currentTime: this.state.getCurrentTime(),
      duration: this.state.getDuration(),
      buffered: this.state.getBuffered()
    })
  }

  /**
   * Updates volume and mute state in state store and emits `'volumechange'` / `'mutechange'`.
   *
   * Обновляет громкость и беззвучный режим и генерирует события `'volumechange'` / `'mutechange'`.
   * @param volume normalized volume in `[0, 1]` / нормализованная громкость в `[0, 1]`
   * @param muted muted flag / флаг без звука
   */
  protected updateVolume(volume: number, muted: boolean): void {
    const previousVolume = this.state.getVolume()
    const previousMuted = this.state.isMuted()

    this.state.setVolume(volume)
    this.state.setMuted(muted)

    if (previousVolume !== this.state.getVolume() || previousMuted !== muted) {
      this.events.emit('volumechange', {
        volume: this.state.getVolume(),
        muted
      })
    }

    if (previousMuted !== muted) {
      this.events.emit('mutechange', { muted })
    }
  }

  /**
   * Destroys underlying provider player resources.
   *
   * Освобождает ресурсы нижележащего плеера провайдера.
   */
  protected abstract destroyPlayer(): void | Promise<void>

  /**
   * Exits fullscreen mode via provider API.
   *
   * Выходит из полноэкранного режима через API провайдера.
   */
  protected executeExitFullscreen(): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Exits Picture-in-Picture mode via provider API.
   *
   * Выходит из режима Picture-in-Picture через API провайдера.
   */
  protected executeExitPictureInPicture(): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Pauses playback via provider API.
   *
   * Ставит воспроизведение на паузу через API провайдера.
   */
  protected executePause(): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Starts playback via provider API.
   *
   * Запускает воспроизведение через API провайдера.
   */
  protected executePlay(): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Enters fullscreen mode via provider API.
   *
   * Переходит в полноэкранный режим через API провайдера.
   */
  protected executeRequestFullscreen(): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Enters Picture-in-Picture mode via provider API.
   *
   * Переходит в режим Picture-in-Picture через API провайдера.
   */
  protected executeRequestPictureInPicture(): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Seeks playback via provider API.
   *
   * Выполняет перемотку через API провайдера.
   * @param _seconds target time in seconds / целевое время в секундах
   */
  protected executeSeek(_seconds: number): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Sets loop flag via provider API.
   *
   * Устанавливает режим повтора через API провайдера.
   * @param _loop loop flag / флаг повтора
   */
  protected executeSetLoop(_loop: boolean): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Sets mute state via provider API.
   *
   * Устанавливает беззвучный режим через API провайдера.
   * @param _muted muted flag / флаг без звука
   */
  protected executeSetMuted(_muted: boolean): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Sets playback speed via provider API.
   *
   * Устанавливает скорость воспроизведения через API провайдера.
   * @param _rate playback speed multiplier / множитель скорости
   */
  protected executeSetPlaybackRate(_rate: number): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Sets volume level via provider API.
   *
   * Устанавливает уровень громкости через API провайдера.
   * @param _volume normalized volume in `[0, 1]` / нормализованная громкость в `[0, 1]`
   */
  protected executeSetVolume(_volume: number): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Stops playback via provider API.
   *
   * Останавливает воспроизведение через API провайдера.
   */
  protected executeStop(): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Synchronizes state from provider SDK.
   *
   * Синхронизирует состояние с SDK провайдера.
   */
  protected executeSyncState(): void | Promise<void> {
    // Optional provider override
  }

  /**
   * Marks player as ready and emits `'ready'` event.
   *
   * Отмечает плеер как готовый и отправляет событие `'ready'`.
   */
  protected markReady(): void {
    if (this.destroyed) {
      return
    }

    this.state.setReady(true)
    if (this.state.getStatus() === 'idle' || this.state.getStatus() === 'loading') {
      this.updateStatus('ready')
    }

    this.events.emit('ready', { state: this.state.getSnapshot() })
  }

  /**
   * Mounts underlying provider player into the container element.
   *
   * Монтирует нижележащий плеер провайдера в контейнер.
   * @param element container DOM element / контейнер DOM
   * @param revision mount revision guarding against stale async operations / ревизия монтирования
   */
  protected abstract mountPlayer(element: HTMLElement, revision: number): void | Promise<void>

  /**
   * Parses source URL into provider-specific metadata.
   *
   * Разбирает URL источника в метаданные провайдера.
   * @param source normalized source URL / нормализованный URL источника
   * @returns parsed metadata or undefined / разобранные метаданные или undefined
   */
  protected abstract parseSource(source: string): VideoParsedSource | undefined

  /**
   * Reports an error to `ErrorCenter`, updates state, and emits `'error'`.
   *
   * Передаёт ошибку в `ErrorCenter`, обновляет состояние и генерирует событие `'error'`.
   * @param code error code identifier / код ошибки
   * @param message descriptive message / описание ошибки
   * @param details raw error payload / исходная ошибка
   */
  protected reportError(code: string, message: string, details?: unknown): void {
    this.state.setError(details ?? message)
    this.updateStatus('error')
    this.errorCenter.on({
      group: 'video',
      code,
      message,
      details
    })
    this.events.emit('error', {
      code,
      error: details ?? message
    })
  }

  /**
   * Executes a control action only when the capability is supported and player is active.
   * Reports unsupported control calls to `ErrorCenter` instead of throwing.
   *
   * Выполняет действие управления только если возможность поддерживается и плеер активен.
   * Ошибки и неподдерживаемые вызовы передаются в `ErrorCenter`.
   * @param capability required capability key / требуемый ключ возможности
   * @param action async or sync action callback / колбэк действия
   */
  protected async runControlAction(
    capability: VideoCapabilityKey,
    action: () => void | Promise<void>
  ): Promise<void> {
    if (this.destroyed) {
      return
    }

    if (!this.hasCapability(capability)) {
      this.errorCenter.on({
        group: 'video',
        code: 'unsupportedControl',
        message: `Control "${capability}" is not supported for provider "${this.getProviderName()}". Use getEmbedCode() to render the standard player.`
      })
      return
    }

    try {
      await action()
    } catch (error) {
      this.reportError('controlError', `Failed to execute "${capability}" on "${this.getProviderName()}".`, error)
    }
  }

  /**
   * Starts periodic polling for SDKs without native `timeupdate` events.
   *
   * Запускает периодический опрос времени для SDK без нативного события `timeupdate`.
   * @param callback polling callback / функция опроса
   */
  protected startTimePolling(callback: () => void): void {
    this.stopTimePolling()
    this.timePollingTimer = setInterval(callback, this.config.getTimeUpdateIntervalMs())
  }

  /**
   * Stops periodic time polling timer, if active.
   *
   * Останавливает таймер опроса текущего времени.
   */
  protected stopTimePolling(): void {
    if (this.timePollingTimer !== undefined) {
      clearInterval(this.timePollingTimer)
      this.timePollingTimer = undefined
    }
  }
}
