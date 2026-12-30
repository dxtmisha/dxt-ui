import { ErrorCenter, isString, type ErrorCenterInstance } from '@dxtmisha/functional-basic'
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
} from '../types/videoTypes'
import { VIDEO_EMBED_ONLY_CAPABILITIES, type VideoAbstract } from './Video/VideoAbstract'
import { VideoConfig } from './Video/VideoConfig'
import { VideoProviders } from './Video/VideoProviders'

/** Persisted listener entry re-bound across `setSource()` calls / Запись слушателя для переподписки при смене источника */
interface PersistedVideoListener {
  eventName: VideoEventName
  listener: VideoEventListener<VideoEventName>
  unsubscribe?: () => void
}

/**
 * High-level facade over `VideoAbstract` controllers that resolves providers automatically via `VideoProviders`.
 * Lets callers check `isControl()` first, drive playback programmatically when available, or fall back to
 * `getEmbedCode()` for standard iframe/video insertion, while preserving event subscriptions across `setSource()`.
 *
 * Высокоуровневый фасад над контроллерами `VideoAbstract` с автоопределением провайдера через `VideoProviders`.
 * Позволяет проверить `isControl()`, управлять воспроизведением при поддержке API или получить `getEmbedCode()`
 * для стандартной вставки. Сохраняет подписки на события при вызове `setSource()`.
 */
export class Video {
  /** Active underlying provider controller / Активный экземпляр контроллера провайдера */
  protected player?: VideoAbstract

  /** Target DOM container or video element / Целевой DOM-элемент */
  protected element?: HTMLElement

  /** Last options passed to the facade / Последние переданные опции */
  protected options: VideoOptions

  /** Centralized error reporter / Централизованный обработчик ошибок */
  protected readonly errorCenter: ErrorCenterInstance

  /** Listeners persisted across source switches / Слушатели, сохраняемые при смене источника */
  private readonly persistedListeners: PersistedVideoListener[] = []

  /** Revision counter guarding concurrent `setSource()` / `destroy()` operations / Счётчик ревизий смены источника */
  private sourceRevision: number = 0

  /**
   * Constructor resolves a `VideoAbstract` controller from a URL string or wraps an existing instance.
   *
   * Конструктор создаёт контроллер `VideoAbstract` из URL или оборачивает готовый экземпляр.
   * @param source video URL or `VideoAbstract` instance / URL видео или экземпляр `VideoAbstract`
   * @param element optional target DOM element / опциональный целевой DOM-элемент
   * @param options video controller options / опции контроллера видео
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    source: string | VideoAbstract,
    element?: HTMLElement,
    options: VideoOptions = {},
    errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
    this.element = element
    this.options = new VideoConfig(options).get()
    this.errorCenter = errorCenter
    this.player = this.resolvePlayer(source, element, this.options)
  }

  /**
   * Checks whether programmatic control API is available for the active video source.
   *
   * Проверяет, доступен ли программный API управления для текущего источника.
   * @returns true if control API is available / true, если управление доступно
   */
  isControl(): boolean {
    return this.player?.isControl() ?? false
  }

  /**
   * Checks whether playback has ended.
   *
   * Проверяет, завершено ли воспроизведение.
   * @returns true if ended / true, если завершено
   */
  isEnded(): boolean {
    return this.player?.isEnded() ?? false
  }

  /**
   * Checks whether fullscreen mode is active.
   *
   * Проверяет, активен ли полноэкранный режим.
   * @returns fullscreen state / состояние полноэкранного режима
   */
  isFullscreen(): boolean {
    return this.player?.isFullscreen() ?? false
  }

  /**
   * Checks whether looping playback is enabled.
   *
   * Проверяет, включён ли повтор.
   * @returns loop state / состояние повтора
   */
  isLoop(): boolean {
    return this.player?.isLoop() ?? false
  }

  /**
   * Checks whether the active player is mounted.
   *
   * Проверяет, смонтирован ли текущий плеер.
   * @returns true if mounted / true, если смонтирован
   */
  isMounted(): boolean {
    return this.player?.isMounted() ?? false
  }

  /**
   * Checks whether audio output is muted.
   *
   * Проверяет, отключён ли звук.
   * @returns muted state / состояние без звука
   */
  isMuted(): boolean {
    return this.player?.isMuted() ?? false
  }

  /**
   * Checks whether playback is paused or inactive.
   *
   * Проверяет, поставлено ли видео на паузу.
   * @returns true if paused / true, если не воспроизводится
   */
  isPaused(): boolean {
    return this.player?.isPaused() ?? true
  }

  /**
   * Checks whether playback is active.
   *
   * Проверяет, идёт ли воспроизведение.
   * @returns true if playing / true, если воспроизводится
   */
  isPlaying(): boolean {
    return this.player?.isPlaying() ?? false
  }

  /**
   * Checks whether the active player is ready.
   *
   * Проверяет, готов ли плеер.
   * @returns true if ready / true, если готов
   */
  isReady(): boolean {
    return this.player?.isReady() ?? false
  }

  /**
   * Checks whether the active player was resolved and parsed successfully.
   *
   * Проверяет, успешно ли создан и разобран активный провайдер.
   * @returns true if valid / true, если источник валиден
   */
  isValid(): boolean {
    return this.player?.isValid() ?? false
  }

  /**
   * Checks whether a specific capability is supported.
   *
   * Проверяет поддержку указанной возможности управления.
   * @param capability capability key / ключ возможности
   * @returns true if supported / true, если поддерживается
   */
  hasCapability(capability: VideoCapabilityKey): boolean {
    return this.player?.hasCapability(capability) ?? false
  }

  /**
   * Returns buffered position in seconds.
   *
   * Возвращает позицию буферизации в секундах.
   * @returns buffered seconds / секунды буферизации
   */
  getBuffered(): number {
    return this.player?.getBuffered() ?? 0
  }

  /**
   * Returns player capabilities (all `false` if unresolved).
   *
   * Возвращает возможности управления плеером.
   * @returns capability flags / флаги возможностей
   */
  getCapabilities(): VideoCapabilities {
    return this.player?.getCapabilities() ?? VIDEO_EMBED_ONLY_CAPABILITIES
  }

  /**
   * Returns current playback time in seconds.
   *
   * Возвращает текущую позицию воспроизведения в секундах.
   * @returns current time in seconds / текущее время в секундах
   */
  getCurrentTime(): number {
    return this.player?.getCurrentTime() ?? 0
  }

  /**
   * Returns total media duration in seconds.
   *
   * Возвращает длительность видео в секундах.
   * @returns duration in seconds / длительность в секундах
   */
  getDuration(): number {
    return this.player?.getDuration() ?? 0
  }

  /**
   * Returns safe HTML embed attributes for the active video.
   *
   * Возвращает безопасные HTML-атрибуты вставки.
   * @param options optional embed overrides / опциональные переопределения вставки
   * @returns attributes record / словарь атрибутов
   */
  getEmbedAttributes(options?: VideoEmbedOptions): Record<string, string | boolean | undefined> {
    return this.player?.getEmbedAttributes(options) ?? {}
  }

  /**
   * Returns safe HTML embed code (`<iframe>` or `<video>`).
   * Call this when `isControl()` returns `false` or for SSR output.
   *
   * Возвращает безопасный HTML-код для вставки (`<iframe>` или `<video>`).
   * Используйте, если `isControl()` вернул `false`, или для SSR.
   * @param options optional embed overrides / опциональные переопределения вставки
   * @returns HTML embed string / HTML-строка вставки
   */
  getEmbedCode(options?: VideoEmbedOptions): string {
    return this.player?.getEmbedCode(options) ?? ''
  }

  /**
   * Returns full embed descriptor (`tag`, `url`, `attributes`, `html`).
   *
   * Возвращает полный дескриптор вставки.
   * @param options optional embed overrides / опциональные переопределения вставки
   * @returns embed descriptor or undefined / дескриптор вставки или undefined
   */
  getEmbedDescriptor(options?: VideoEmbedOptions): VideoEmbedDescriptor | undefined {
    return this.player?.getEmbedDescriptor(options)
  }

  /**
   * Returns the normalized embed or media URL.
   *
   * Возвращает нормализованный URL вставки или медиафайла.
   * @returns embed URL / URL вставки
   */
  getEmbedUrl(): string {
    return this.player?.getEmbedUrl() ?? ''
  }

  /**
   * Returns parsed source metadata.
   *
   * Возвращает разобранные метаданные источника.
   * @returns parsed metadata or undefined / метаданные или undefined
   */
  getInfo(): VideoParsedSource | undefined {
    return this.player?.getInfo()
  }

  /**
   * Returns current playback speed multiplier.
   *
   * Возвращает текущую скорость воспроизведения.
   * @returns playback rate / скорость воспроизведения
   */
  getPlaybackRate(): number {
    return this.player?.getPlaybackRate() ?? 1
  }

  /**
   * Returns the underlying `VideoAbstract` controller instance.
   *
   * Возвращает нижележащий экземпляр контроллера `VideoAbstract`.
   * @returns active player controller or undefined / активный контроллер или undefined
   */
  getPlayer(): VideoAbstract | undefined {
    return this.player
  }

  /**
   * Returns the configured poster URL or a deterministic provider thumbnail URL.
   *
   * Возвращает заданный URL обложки или детерминированный URL превью провайдера.
   * @returns poster image URL or undefined / URL обложки или undefined
   */
  getPosterUrl(): string | undefined {
    return this.player?.getPosterUrl()
  }

  /**
   * Returns the resolved provider identifier.
   *
   * Возвращает идентификатор активного провайдера.
   * @returns provider name or undefined / имя провайдера или undefined
   */
  getProviderName(): VideoProviderName | undefined {
    return this.player?.getProviderName()
  }

  /**
   * Returns regions associated with the active provider.
   *
   * Возвращает регионы популярности активного провайдера.
   * @returns region list / список регионов
   */
  getRegions(): readonly VideoRegion[] {
    return this.player?.getRegions() ?? []
  }

  /**
   * Returns the original source string.
   *
   * Возвращает исходную строку источника.
   * @returns source URL string / исходный URL
   */
  getSource(): string {
    return this.player?.getSource() ?? ''
  }

  /**
   * Returns current playback state snapshot.
   *
   * Возвращает снимок текущего состояния воспроизведения.
   * @returns state snapshot or undefined / снимок состояния или undefined
   */
  getState(): VideoStateSnapshot | undefined {
    return this.player?.getState()
  }

  /**
   * Returns current lifecycle status.
   *
   * Возвращает текущий статус жизненного цикла.
   * @returns playback status / статус воспроизведения
   */
  getStatus(): VideoStatus {
    return this.player?.getStatus() ?? 'idle'
  }

  /**
   * Returns extracted video identifier.
   *
   * Возвращает идентификатор видео.
   * @returns video ID or undefined / идентификатор видео или undefined
   */
  getVideoId(): string | undefined {
    return this.player?.getVideoId()
  }

  /**
   * Returns normalized volume level in `[0, 1]`.
   *
   * Возвращает нормализованную громкость в `[0, 1]`.
   * @returns volume level / уровень громкости
   */
  getVolume(): number {
    return this.player?.getVolume() ?? 1
  }

  /**
   * Updates target DOM element and remounts the active player.
   *
   * Обновляет целевой DOM-элемент и перемонтирует активный плеер.
   * @param element target DOM element / целевой DOM-элемент
   */
  async setElement(element?: HTMLElement): Promise<void> {
    this.element = element
    await this.player?.setElement(element)
  }

  /**
   * Sets loop playback flag.
   *
   * Устанавливает флаг повтора.
   * @param loop loop flag / флаг повтора
   */
  async setLoop(loop: boolean): Promise<void> {
    await this.player?.setLoop(loop)
  }

  /**
   * Sets mute state.
   *
   * Устанавливает беззвучный режим.
   * @param muted muted flag / флаг без звука
   */
  async setMuted(muted: boolean): Promise<void> {
    await this.player?.setMuted(muted)
  }

  /**
   * Sets playback speed multiplier.
   *
   * Устанавливает скорость воспроизведения.
   * @param rate playback rate / скорость воспроизведения
   */
  async setPlaybackRate(rate: number): Promise<void> {
    await this.player?.setPlaybackRate(rate)
  }

  /**
   * Switches to a new source URL or provider instance, re-binding persisted listeners
   * and remounting automatically if the previous player was mounted.
   *
   * Переключает на новый URL или экземпляр провайдера, сохраняя подписки на события
   * и перемонтируя плеер, если предыдущий был смонтирован.
   * @param source next video URL or `VideoAbstract` instance / новый URL или экземпляр
   * @param options optional options overriding previous settings / опциональные новые опции
   * @returns current facade instance / текущий экземпляр фасада
   */
  async setSource(source: string | VideoAbstract, options?: VideoOptions): Promise<this> {
    const currentRevision = ++this.sourceRevision
    const wasMounted = this.player?.isMounted() ?? false
    const previousPlayer = this.player

    if (previousPlayer) {
      for (const entry of this.persistedListeners) {
        entry.unsubscribe?.()
        entry.unsubscribe = undefined
      }

      this.player = undefined
      await previousPlayer.destroy()
    }

    if (currentRevision !== this.sourceRevision) {
      return this
    }

    this.options = new VideoConfig(options ?? this.options).get()
    const nextPlayer = this.resolvePlayer(source, this.element, this.options)
    this.player = nextPlayer
    this.bindPersistedListeners()

    if (wasMounted && this.element && nextPlayer) {
      await nextPlayer.mount(this.element)

      if (currentRevision !== this.sourceRevision) {
        await nextPlayer.destroy()
      }
    }

    return this
  }

  /**
   * Sets normalized volume level in `[0, 1]`.
   *
   * Устанавливает нормализованный уровень громкости в `[0, 1]`.
   * @param volume volume level / уровень громкости
   */
  async setVolume(volume: number): Promise<void> {
    await this.player?.setVolume(volume)
  }

  /**
   * Destroys the active player and clears persisted listeners.
   *
   * Уничтожает активный плеер и очищает сохранённые слушатели.
   */
  async destroy(): Promise<void> {
    this.sourceRevision += 1

    for (const entry of this.persistedListeners) {
      entry.unsubscribe?.()
    }

    this.persistedListeners.length = 0
    const activePlayer = this.player
    this.player = undefined
    await activePlayer?.destroy()
  }

  /**
   * Exits fullscreen mode.
   *
   * Выходит из полноэкранного режима.
   */
  async exitFullscreen(): Promise<void> {
    await this.player?.exitFullscreen()
  }

  /**
   * Exits Picture-in-Picture mode.
   *
   * Выходит из режима Picture-in-Picture.
   */
  async exitPictureInPicture(): Promise<void> {
    await this.player?.exitPictureInPicture()
  }

  /**
   * Resolves a poster/thumbnail URL synchronously or asynchronously via oEmbed.
   *
   * Разрешает URL обложки синхронно или асинхронно через oEmbed.
   * @returns resolved poster URL or undefined / URL обложки или undefined
   */
  async fetchPosterUrl(): Promise<string | undefined> {
    return this.player?.fetchPosterUrl()
  }

  /**
   * Mounts the active player into the target DOM element.
   *
   * Монтирует активный плеер в целевой DOM-элемент.
   * @param element optional DOM element overriding stored target / опциональный DOM-элемент
   */
  async mount(element?: HTMLElement): Promise<void> {
    if (element !== undefined) {
      this.element = element
    }

    if (this.player) {
      await this.player.mount(this.element)
    }
  }

  /**
   * Mutes audio output.
   *
   * Отключает звук.
   */
  async mute(): Promise<void> {
    await this.player?.mute()
  }

  /**
   * Unsubscribes a listener from both persisted list and active player.
   *
   * Отписывает слушатель от сохранённого списка и активного плеера.
   * @param eventName event identifier / имя события
   * @param listener listener callback / функция-слушатель
   * @returns current facade instance / текущий экземпляр фасада
   */
  off<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): this {
    for (let index = this.persistedListeners.length - 1; index >= 0; index -= 1) {
      const entry = this.persistedListeners[index]
      if (entry.eventName === eventName && entry.listener === listener) {
        entry.unsubscribe?.()
        this.persistedListeners.splice(index, 1)
      }
    }

    this.player?.off(eventName, listener)
    return this
  }

  /**
   * Subscribes a listener that persists across `setSource()` switches.
   *
   * Подписывает слушатель с сохранением при смене источника через `setSource()`.
   * @param eventName event identifier / имя события
   * @param listener listener callback / функция-слушатель
   * @returns unsubscribe callback / функция отписки
   */
  on<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void {
    const existing = this.persistedListeners.find(
      entry => entry.eventName === eventName && entry.listener === listener
    )

    if (!existing) {
      const entry: PersistedVideoListener = {
        eventName,
        listener: listener as VideoEventListener<VideoEventName>,
        unsubscribe: this.player?.on(eventName, listener)
      }
      this.persistedListeners.push(entry)
    }

    return () => {
      this.off(eventName, listener)
    }
  }

  /**
   * Subscribes a one-time listener on the active player.
   *
   * Подписывает одноразовый слушатель на активный плеер.
   * @param eventName event identifier / имя события
   * @param listener listener callback / функция-слушатель
   * @returns unsubscribe callback / функция отписки
   */
  once<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void {
    if (!this.player) {
      return () => undefined
    }

    return this.player.once(eventName, listener)
  }

  /**
   * Pauses playback.
   *
   * Ставит воспроизведение на паузу.
   */
  async pause(): Promise<void> {
    await this.player?.pause()
  }

  /**
   * Starts or resumes playback.
   *
   * Запускает или возобновляет воспроизведение.
   */
  async play(): Promise<void> {
    await this.player?.play()
  }

  /**
   * Requests fullscreen mode.
   *
   * Запрашивает полноэкранный режим.
   */
  async requestFullscreen(): Promise<void> {
    await this.player?.requestFullscreen()
  }

  /**
   * Requests Picture-in-Picture mode.
   *
   * Запрашивает режим Picture-in-Picture.
   */
  async requestPictureInPicture(): Promise<void> {
    await this.player?.requestPictureInPicture()
  }

  /**
   * Seeks playback to specified offset in seconds.
   *
   * Перематывает воспроизведение на указанную секунду.
   * @param seconds target seconds / целевая позиция в секундах
   */
  async seek(seconds: number): Promise<void> {
    await this.player?.seek(seconds)
  }

  /**
   * Stops playback.
   *
   * Останавливает воспроизведение.
   */
  async stop(): Promise<void> {
    await this.player?.stop()
  }

  /**
   * Synchronizes playback state from the active player SDK.
   *
   * Синхронизирует состояние с SDK активного плеера.
   * @returns state snapshot or undefined / снимок состояния или undefined
   */
  async syncState(): Promise<VideoStateSnapshot | undefined> {
    return this.player?.syncState()
  }

  /**
   * Toggles play/pause state.
   *
   * Переключает между воспроизведением и паузой.
   */
  async toggle(): Promise<void> {
    await this.player?.toggle()
  }

  /**
   * Unmutes audio output.
   *
   * Включает звук.
   */
  async unmute(): Promise<void> {
    await this.player?.unmute()
  }

  /**
   * Re-binds all persisted listeners onto the current `player`.
   *
   * Переподписывает все сохранённые слушатели на текущий `player`.
   */
  private bindPersistedListeners(): void {
    if (!this.player) {
      return
    }

    for (const entry of this.persistedListeners) {
      entry.unsubscribe = this.player.on(entry.eventName, entry.listener)
    }
  }

  /**
   * Resolves a provider instance from a source string or returns a supplied `VideoAbstract`.
   * Reports an error to `ErrorCenter` when no registered provider matches.
   *
   * Создаёт контроллер по URL или возвращает переданный `VideoAbstract`.
   * При отсутствии подходящего провайдера сообщает в `ErrorCenter`.
   * @param source URL string or controller instance / URL или экземпляр контроллера
   * @param element target element / целевой элемент
   * @param options video options / опции видео
   * @returns resolved controller or undefined / контроллер или undefined
   */
  private resolvePlayer(
    source: string | VideoAbstract,
    element?: HTMLElement,
    options: VideoOptions = {}
  ): VideoAbstract | undefined {
    if (!isString(source)) {
      return source
    }

    const player = VideoProviders.create(source, element, options, this.errorCenter)

    if (!player) {
      this.errorCenter.on({
        group: 'video',
        code: 'providerNotFound',
        message: `No registered video provider can handle source: ${source}`,
        details: { source, provider: options.provider }
      })
    }

    return player
  }
}
