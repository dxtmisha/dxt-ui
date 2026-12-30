import { computed, nextTick, type Ref, ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isDomRuntime,
  isFilled
} from '@dxtmisha/functional'
import {
  registerVideoProviders,
  Video as VideoController,
  type VideoCapabilities,
  type VideoEmbedDescriptor,
  type VideoEmbedOptions,
  type VideoOptions,
  type VideoParsedSource,
  VideoProviders,
  type VideoProviderName,
  type VideoStatus
} from '@dxtmisha/video'

import type { ModelInclude } from '../../classes/ModelInclude'
import type { VideoPropsBasic } from './props'
import type { VideoEmits } from './types'

/** Fallback capabilities used when no controllable player is active / Резервные флаги возможностей при отсутствии API управления */
const DEFAULT_EMBED_ONLY_CAPABILITIES: VideoCapabilities = /* #__PURE__ */ Object.freeze({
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
 * Lifecycle engine wrapping `@dxtmisha/video` with SSR-safe metadata resolution,
 * reactive state refs, model synchronization, and event forwarding.
 *
 * Движок жизненного цикла, оборачивающий `@dxtmisha/video` с SSR-безопасным разбором метаданных,
 * реактивными ref-состояниями, синхронизацией моделей и пробросом событий.
 */
export class VideoEngine extends DesignLifecycleAbstract {
  /** Current playback lifecycle status / Текущий статус жизненного цикла воспроизведения */
  readonly status = ref<VideoStatus>('idle')

  /** Current playback position in seconds / Текущая позиция воспроизведения в секундах */
  readonly currentTime = ref<number>(0)

  /** Total media duration in seconds / Общая длительность медиа в секундах */
  readonly duration = ref<number>(0)

  /** Buffered end position in seconds / Позиция буферизации в секундах */
  readonly buffered = ref<number>(0)

  /** Normalized volume in [0, 1] / Нормализованная громкость в [0, 1] */
  readonly volume = ref<number>(1)

  /** Whether audio is muted / Отключён ли звук */
  readonly muted = ref<boolean>(false)

  /** Current playback speed multiplier / Текущая скорость воспроизведения */
  readonly playbackRate = ref<number>(1)

  /** Whether looping is enabled / Включён ли повтор */
  readonly loop = ref<boolean>(false)

  /** Whether fullscreen mode is active / Активен ли полноэкранный режим */
  readonly fullscreen = ref<boolean>(false)

  /** Last playback error payload / Последняя ошибка воспроизведения */
  readonly errorData = ref<unknown>(undefined)

  /** Whether preview poster facade is currently visible / Видима ли сейчас обложка-превью */
  readonly isPreviewActive = ref<boolean>(false)

  /** Active provider identifier / Активный идентификатор провайдера */
  readonly providerName = ref<VideoProviderName | undefined>(undefined)

  /** Parsed source metadata / Разобранные метаданные источника */
  readonly parsedInfo = ref<VideoParsedSource | undefined>(undefined)

  /** Active player capabilities / Возможности активного плеера */
  readonly capabilitiesData = ref<VideoCapabilities>(DEFAULT_EMBED_ONLY_CAPABILITIES)

  /** Active embed descriptor for iframe/video fallback / Дескриптор вставки для iframe/video */
  readonly embedDescriptor = ref<VideoEmbedDescriptor | undefined>(undefined)

  /** Whether current source has a controllable player API / Поддерживает ли текущий источник API управления */
  readonly hasControl = ref<boolean>(false)

  /** Auto-resolved poster/cover URL from provider / Автоматически определённый URL обложки провайдера */
  readonly resolvedPoster = ref<string | undefined>(undefined)

  /** Whether player is ready for commands / Готов ли плеер к командам */
  readonly isReady = computed<boolean>(() => this.status.value === 'ready'
    || this.status.value === 'playing'
    || this.status.value === 'paused'
    || this.status.value === 'buffering'
    || this.status.value === 'ended')

  /** Whether playback is active / Идёт ли сейчас воспроизведение */
  readonly isPlaying = computed<boolean>(() => this.status.value === 'playing')

  /** Whether playback is paused or inactive / Находится ли видео на паузе */
  readonly isPaused = computed<boolean>(() => !this.isPlaying.value)

  /** Whether playback reached the end / Завершено ли воспроизведение */
  readonly isEnded = computed<boolean>(() => this.status.value === 'ended')

  /** Whether player is in buffering or loading state / Находится ли плеер в состоянии загрузки или буферизации */
  readonly isBuffering = computed<boolean>(() => this.status.value === 'loading' || this.status.value === 'buffering')

  /** Underlying headless video controller / Нижележащий headless-контроллер видео */
  protected controller?: VideoController

  /** Event unsubscribe callbacks bound to current controller / Функции отписки от событий текущего контроллера */
  protected unsubscribers: (() => void)[] = []

  /** Whether the host component is currently mounted / Смонтирован ли родительский компонент */
  protected mounted = false

  /** Whether last update came from internal controller to prevent watch echo / Защита от эха при внутреннем обновлении */
  protected isSyncingModel = false

  /** Monotonic revision counter for async mounts and reloads / Счётчик ревизий для асинхронных монтирований */
  protected mountRevision = 0

  /** Last non-buffering playback status / Предыдущий статус воспроизведения перед буферизацией */
  protected statusBeforeBuffering: VideoStatus = 'paused'

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param rootElement root container ref / ref корневого контейнера
   * @param playerElement player mount target ref / ref контейнера монтирования плеера
   * @param modelLoop loop model synchronizer getter / геттер синхронизатора модели повтора
   * @param modelMuted muted model synchronizer getter / геттер синхронизатора модели звука
   * @param modelPlaying playing model synchronizer getter / геттер синхронизатора модели воспроизведения
   * @param modelTime time model synchronizer getter / геттер синхронизатора модели времени
   * @param modelVolume volume model synchronizer getter / геттер синхронизатора модели громкости
   * @param emits component emitter / эмиттер событий компонента
   * @param hasControlsSlot callback indicating whether an explicit controls slot is provided / колбэк наличия явного слота controls
   */
  constructor(
    protected readonly props: Readonly<VideoPropsBasic>,
    protected readonly rootElement: Ref<HTMLDivElement | undefined>,
    protected readonly playerElement: Ref<HTMLDivElement | undefined>,
    protected readonly modelLoop?: () => ModelInclude<boolean>,
    protected readonly modelMuted?: () => ModelInclude<boolean>,
    protected readonly modelPlaying?: () => ModelInclude<boolean>,
    protected readonly modelTime?: () => ModelInclude<number>,
    protected readonly modelVolume?: () => ModelInclude<number>,
    protected readonly emits?: ConstrEmit<VideoEmits>,
    protected readonly hasControlsSlot?: () => boolean
  ) {
    super()
    this.volume.value = this.clampVolume(props.modelVolume ?? props.volume ?? 1)
    this.muted.value = Boolean(props.muted || props.modelMuted)
    this.loop.value = Boolean(props.loop || props.modelLoop)
    this.playbackRate.value = props.playbackRate ?? 1
    this.isPreviewActive.value = Boolean(props.preview)
    this.resolveMetadataOnly()
  }

  /**
   * Mounts player controller when appropriate and registers lifecycle watchers.
   *
   * Монтирует контроллер плеера при необходимости и регистрирует наблюдатели жизненного цикла.
   */
  override readonly onMounted = (): void => {
    this.mounted = true
    this.stopWatch()

    if (isDomRuntime()) {
      document.addEventListener('fullscreenchange', this.onDocumentFullscreenChange)
    }

    this.registerWatch(
      watch(
        () => [this.props.src, this.props.provider, this.props.controlsMode, this.props.showControls, this.props.providerOptions],
        () => {
          this.isPreviewActive.value = Boolean(this.props.preview)
          void this.reinitializeController()
        }
      ),
      watch(
        () => this.props.preview,
        (nextPreview) => {
          this.isPreviewActive.value = Boolean(nextPreview)
          if (!nextPreview && !this.controller?.isMounted() && this.isControl()) {
            void this.mountLiveController()
          }
        }
      ),
      watch(
        () => Boolean(this.props.playing || this.props.modelPlaying),
        (nextPlaying) => {
          if (this.isSyncingModel || !this.isControl()) {
            return
          }

          if (nextPlaying && !this.isPlaying.value) {
            void this.play()
          } else if (!nextPlaying && this.isPlaying.value) {
            void this.pause()
          }
        }
      ),
      watch(
        () => this.props.modelTime ?? this.props.time,
        (nextTime) => {
          if (this.isSyncingModel || nextTime === undefined || !this.isControl()) {
            return
          }

          if (Math.abs(nextTime - this.currentTime.value) > 0.25) {
            void this.seek(nextTime)
          }
        }
      ),
      watch(
        () => this.props.modelVolume ?? this.props.volume,
        (nextVolume) => {
          if (this.isSyncingModel || nextVolume === undefined) {
            return
          }

          const clamped = this.clampVolume(nextVolume)
          this.volume.value = clamped
          if (this.isControl()) {
            void this.controller?.setVolume(clamped)
          }
        }
      ),
      watch(
        () => Boolean(this.props.muted || this.props.modelMuted),
        (nextMuted) => {
          if (this.isSyncingModel) {
            return
          }

          this.muted.value = nextMuted
          if (this.isControl()) {
            void this.controller?.setMuted(nextMuted)
          }
        }
      ),
      watch(
        () => Boolean(this.props.loop || this.props.modelLoop),
        (nextLoop) => {
          if (this.isSyncingModel) {
            return
          }

          this.loop.value = nextLoop
          if (this.isControl()) {
            void this.controller?.setLoop(nextLoop)
          }
        }
      ),
      watch(
        () => this.props.playbackRate,
        (nextRate) => {
          if (nextRate === undefined) {
            return
          }

          this.playbackRate.value = nextRate
          if (this.isControl()) {
            void this.controller?.setPlaybackRate(nextRate)
          }
        }
      )
    )

    if ((this.props.src ?? '') !== (this.controller?.getSource() ?? '')) {
      void this.reinitializeController()
    } else {
      if (this.controller?.isValid()) {
        void this.resolveAsyncPoster(this.controller, this.mountRevision)
      }

      if (this.hasSource() && !this.isPreviewActive.value && this.isControl()) {
        void this.mountLiveController()
      }
    }
  }

  /**
   * Cleans up active video controller and subscriptions on unmount.
   *
   * Очищает активный контроллер видео и подписки при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.mounted = false
    this.mountRevision += 1
    if (isDomRuntime()) {
      document.removeEventListener('fullscreenchange', this.onDocumentFullscreenChange)
    }
    this.disposeController()
  }

  /**
   * Checks whether programmatic control API is available for the active source.
   *
   * Проверяет, доступен ли программный API управления для текущего источника.
   * @returns true if control API is available / true, если API доступен
   */
  isControl(): boolean {
    return this.hasControl.value
  }

  /**
   * Checks whether the active source is a direct HTML5 video file rather than a third-party hosting.
   *
   * Проверяет, является ли активный источник прямым HTML5-видеофайлом, а не сторонним хостингом.
   * @returns true if provider is `'direct'` / true, если провайдер `'direct'`
   */
  isDirect(): boolean {
    return this.providerName.value === 'direct'
  }

  /**
   * Checks whether a non-empty source URL is provided.
   *
   * Проверяет, задан ли непустой URL источника.
   * @returns true when source is filled / true, если источник задан
   */
  hasSource(): boolean {
    return isFilled(this.props.src)
  }

  /**
   * Checks whether a specific control capability is supported.
   *
   * Проверяет поддержку конкретной возможности управления.
   * @param capability capability key / ключ возможности
   * @returns true if supported / true, если поддерживается
   */
  hasCapability(capability: keyof VideoCapabilities): boolean {
    return Boolean(this.capabilitiesData.value[capability])
  }

  /**
   * Returns safe HTML embed code for iframe/video fallback insertion.
   *
   * Возвращает безопасный HTML-код для вставки iframe/video.
   * @param options optional embed overrides / опциональные переопределения
   * @returns HTML embed string / HTML-строка вставки
   */
  getEmbedCode(options?: VideoEmbedOptions): string {
    return this.controller?.getEmbedCode(options) ?? this.embedDescriptor.value?.html ?? ''
  }

  /**
   * Returns full embed descriptor object.
   *
   * Возвращает полный дескриптор вставки.
   * @param options optional embed overrides / опциональные переопределения
   * @returns embed descriptor or undefined / дескриптор или undefined
   */
  getEmbedDescriptor(options?: VideoEmbedOptions): VideoEmbedDescriptor | undefined {
    if (options && this.controller) {
      return this.controller.getEmbedDescriptor(options)
    }

    return this.embedDescriptor.value
  }

  /**
   * Starts or resumes playback.
   *
   * Запускает или возобновляет воспроизведение.
   */
  readonly play = async (): Promise<void> => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    if (this.isPreviewActive.value) {
      await this.dismissPreviewAndPlay()
      return
    }

    await this.controller?.play()
  }

  /**
   * Pauses playback.
   *
   * Ставит воспроизведение на паузу.
   */
  readonly pause = async (): Promise<void> => {
    await this.controller?.pause()
  }

  /**
   * Stops playback and resets position.
   *
   * Останавливает воспроизведение и сбрасывает позицию.
   */
  readonly stop = async (): Promise<void> => {
    await this.controller?.stop()
  }

  /**
   * Toggles between play and pause.
   *
   * Переключает между воспроизведением и паузой.
   */
  readonly toggle = async (): Promise<void> => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    if (this.isPreviewActive.value) {
      await this.dismissPreviewAndPlay()
      return
    }

    if (this.isPlaying.value) {
      await this.pause()
    } else {
      await this.play()
    }
  }

  /**
   * Seeks playback to the specified time in seconds.
   *
   * Перематывает воспроизведение на указанную позицию в секундах.
   * @param seconds target offset in seconds / целевая позиция в секундах
   */
  readonly seek = async (seconds: number): Promise<void> => {
    if (this.props.disabled || this.props.readonly || !Number.isFinite(seconds)) {
      return
    }

    const bounded = this.duration.value > 0
      ? Math.min(this.duration.value, Math.max(0, seconds))
      : Math.max(0, seconds)

    await this.controller?.seek(bounded)
  }

  /**
   * Sets normalized volume in `[0, 1]`.
   *
   * Устанавливает нормализованную громкость в `[0, 1]`.
   * @param volume target volume / целевая громкость
   */
  readonly setVolume = async (volume: number): Promise<void> => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    const clamped = this.clampVolume(volume)
    this.volume.value = clamped
    this.emitModelUpdate(() => {
      this.modelVolume?.().emit(clamped)
    })
    await this.controller?.setVolume(clamped)
  }

  /**
   * Mutes audio output.
   *
   * Отключает звук.
   */
  readonly mute = async (): Promise<void> => {
    await this.setMuted(true)
  }

  /**
   * Unmutes audio output.
   *
   * Включает звук.
   */
  readonly unmute = async (): Promise<void> => {
    await this.setMuted(false)
  }

  /**
   * Sets mute flag.
   *
   * Устанавливает флаг без звука.
   * @param muted target muted flag / целевой флаг без звука
   */
  readonly setMuted = async (muted: boolean): Promise<void> => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    this.muted.value = muted
    this.emitModelUpdate(() => {
      this.modelMuted?.().emit(muted)
    })
    await this.controller?.setMuted(muted)
  }

  /**
   * Toggles audio mute state.
   *
   * Переключает состояние звука.
   */
  readonly toggleMute = async (): Promise<void> => {
    await this.setMuted(!this.muted.value)
  }

  /**
   * Sets playback speed multiplier.
   *
   * Устанавливает скорость воспроизведения.
   * @param rate playback rate / множитель скорости
   */
  readonly setPlaybackRate = async (rate: number): Promise<void> => {
    if (this.props.disabled || this.props.readonly || !Number.isFinite(rate) || rate <= 0) {
      return
    }

    this.playbackRate.value = rate
    await this.controller?.setPlaybackRate(rate)
  }

  /**
   * Sets loop playback flag.
   *
   * Устанавливает флаг зацикливания.
   * @param loop target loop flag / целевой флаг повтора
   */
  readonly setLoop = async (loop: boolean): Promise<void> => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    this.loop.value = loop
    this.emitModelUpdate(() => {
      this.modelLoop?.().emit(loop)
    })
    await this.controller?.setLoop(loop)
  }

  /**
   * Toggles loop playback flag.
   *
   * Переключает флаг зацикливания.
   */
  readonly toggleLoop = async (): Promise<void> => {
    await this.setLoop(!this.loop.value)
  }

  /**
   * Requests fullscreen mode.
   * Keeps custom controls visible by fullscreening the root container when `controlsMode === 'custom'`.
   *
   * Запрашивает полноэкранный режим.
   * При `controlsMode === 'custom'` разворачивает корневой контейнер, чтобы сохранить видимость пользовательской панели.
   */
  readonly requestFullscreen = async (): Promise<void> => {
    if (!isDomRuntime()) {
      return
    }

    if (
      this.props.controlsMode === 'custom'
      && this.rootElement.value
      && typeof this.rootElement.value.requestFullscreen === 'function'
    ) {
      try {
        await this.rootElement.value.requestFullscreen()
      } catch {
        // Ignore browser fullscreen rejection (e.g. missing user gesture)
      }
      return
    }

    await this.controller?.requestFullscreen()
  }

  /**
   * Exits fullscreen mode.
   *
   * Выходит из полноэкранного режима.
   */
  readonly exitFullscreen = async (): Promise<void> => {
    if (!isDomRuntime()) {
      return
    }

    if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
      try {
        await document.exitFullscreen()
      } catch {
        // Ignore browser exit fullscreen rejection
      }
      return
    }

    await this.controller?.exitFullscreen()
  }

  /**
   * Toggles fullscreen mode.
   *
   * Переключает полноэкранный режим.
   */
  readonly toggleFullscreen = async (): Promise<void> => {
    if (this.fullscreen.value) {
      await this.exitFullscreen()
    } else {
      await this.requestFullscreen()
    }
  }

  /**
   * Requests Picture-in-Picture mode.
   *
   * Запрашивает режим Picture-in-Picture.
   */
  readonly requestPictureInPicture = async (): Promise<void> => {
    await this.controller?.requestPictureInPicture()
  }

  /**
   * Exits Picture-in-Picture mode.
   *
   * Выходит из режима Picture-in-Picture.
   */
  readonly exitPictureInPicture = async (): Promise<void> => {
    await this.controller?.exitPictureInPicture()
  }

  /**
   * Toggles Picture-in-Picture mode based on current document state.
   *
   * Переключает режим Picture-in-Picture в зависимости от текущего состояния документа.
   */
  readonly togglePictureInPicture = async (): Promise<void> => {
    if (isDomRuntime() && document.pictureInPictureElement) {
      await this.exitPictureInPicture()
    } else {
      await this.requestPictureInPicture()
    }
  }

  /**
   * Dismisses the preview poster facade, mounts the live player, and starts playback.
   *
   * Скрывает обложку-превью, монтирует живой плеер и запускает воспроизведение.
   */
  readonly dismissPreviewAndPlay = async (): Promise<void> => {
    if (this.props.disabled) {
      return
    }

    this.isPreviewActive.value = false
    await nextTick()

    if (this.mounted && this.isControl() && !this.controller?.isMounted()) {
      await this.mountLiveController()
    }

    if (this.mounted && !this.props.readonly && this.isControl() && !this.isPlaying.value) {
      await this.controller?.play()
    }
  }

  /**
   * Clears auto-resolved poster URL (e.g. when remote thumbnail fails to load).
   *
   * Сбрасывает автоматически определённый URL обложки (например, при ошибке загрузки миниатюры).
   */
  readonly clearResolvedPoster = (): void => {
    this.resolvedPoster.value = undefined
  }

  /**
   * Reloads the current video source and clears error state.
   *
   * Перезагружает текущий источник видео и сбрасывает состояние ошибки.
   */
  readonly reload = async (): Promise<void> => {
    this.errorData.value = undefined
    this.status.value = 'idle'
    await this.reinitializeController()
  }

  /**
   * Handles native document fullscreenchange events.
   *
   * Обрабатывает нативное событие fullscreenchange документа.
   */
  protected readonly onDocumentFullscreenChange = (): void => {
    if (!isDomRuntime()) {
      return
    }

    const activeElement = document.fullscreenElement
    const isRootFullscreen = Boolean(
      activeElement
      && (activeElement === this.rootElement.value || this.rootElement.value?.contains(activeElement))
    )

    if (this.fullscreen.value !== isRootFullscreen) {
      this.fullscreen.value = isRootFullscreen
      this.emits?.('fullscreenchange', { fullscreen: isRootFullscreen })
    }
  }

  /**
   * Resolves the provider identifier for the current source before controller initialization.
   *
   * Определяет идентификатор провайдера для текущего источника до инициализации контроллера.
   * @returns resolved provider name or undefined / имя провайдера или undefined
   */
  protected resolveProviderName(): VideoProviderName | undefined {
    if (this.props.provider) {
      return this.props.provider
    }

    if (!this.props.src) {
      return undefined
    }

    if (VideoProviders.getNames().length === 0) {
      registerVideoProviders()
    }

    return VideoProviders.detect(this.props.src)?.name
  }

  /**
   * Builds options object passed into `@dxtmisha/video`.
   * Enables standard native controls for all third-party video hostings unless controls are hidden
   * or an explicit custom `controls` slot is supplied.
   *
   * Формирует объект опций для `@dxtmisha/video`.
   * Включает стандартные контролы для всех видеохостингов, если контролы не скрыты
   * и не передан явный пользовательский слот `controls`.
   * @returns video controller options / опции контроллера видео
   */
  protected buildOptions(): VideoOptions {
    const providerName = this.resolveProviderName()
    const isHosting = providerName !== undefined && providerName !== 'direct'
    const controlsMode = this.props.controlsMode ?? 'custom'
    const useNativeControls = this.props.showControls !== false
      && (
        controlsMode === 'native'
        || (controlsMode === 'custom' && isHosting && !this.hasControlsSlot?.())
      )

    return {
      provider: this.props.provider ?? providerName,
      autoplay: this.props.autoplay,
      muted: Boolean(this.props.muted || this.props.modelMuted),
      loop: Boolean(this.props.loop || this.props.modelLoop),
      controls: useNativeControls,
      playsInline: this.props.playsInline,
      volume: this.props.modelVolume ?? this.props.volume,
      playbackRate: this.props.playbackRate,
      startTime: this.props.startTime,
      endTime: this.props.endTime,
      preload: this.props.preload,
      poster: this.props.poster,
      embed: this.props.embed,
      providerOptions: this.props.providerOptions,
      timeUpdateIntervalMs: this.props.timeUpdateIntervalMs
    }
  }

  /**
   * Clamps a volume number into `[0, 1]`.
   *
   * Ограничивает значение громкости диапазоном `[0, 1]`.
   * @param value candidate volume / входное значение громкости
   * @returns clamped volume / ограниченное значение громкости
   */
  protected clampVolume(value: number): number {
    if (!Number.isFinite(value)) {
      return 1
    }

    return Math.min(1, Math.max(0, value))
  }

  /**
   * Resolves provider metadata and embed descriptor without touching the DOM (SSR-safe).
   *
   * Определяет метаданные провайдера и дескриптор вставки без обращения к DOM (SSR-безопасно).
   */
  protected resolveMetadataOnly(): void {
    this.disposeController()
    this.status.value = 'idle'
    this.errorData.value = undefined
    this.currentTime.value = 0
    this.duration.value = 0
    this.buffered.value = 0
    this.statusBeforeBuffering = 'paused'

    if (!this.hasSource() || !this.props.src) {
      this.providerName.value = undefined
      this.parsedInfo.value = undefined
      this.capabilitiesData.value = DEFAULT_EMBED_ONLY_CAPABILITIES
      this.embedDescriptor.value = undefined
      this.hasControl.value = false
      this.resolvedPoster.value = undefined
      return
    }

    if (VideoProviders.getNames().length === 0) {
      registerVideoProviders()
    }

    const controller = new VideoController(this.props.src, undefined, this.buildOptions())
    this.controller = controller
    this.providerName.value = controller.getProviderName()
    this.parsedInfo.value = controller.getInfo()
    this.capabilitiesData.value = controller.getCapabilities()
    this.hasControl.value = controller.isControl()
    this.resolvedPoster.value = controller.getPosterUrl()
    this.embedDescriptor.value = controller.getEmbedDescriptor({
      title: this.props.title,
      ...this.props.embed
    })
    if (!controller.isValid()) {
      this.status.value = 'error'
      this.errorData.value = { code: 'providerNotFound', source: this.props.src }
    }
    this.bindControllerEvents(controller)
  }

  /**
   * Asynchronously resolves a provider poster URL via official oEmbed when no explicit or deterministic poster exists.
   *
   * Асинхронно получает URL обложки через официальный oEmbed провайдера при отсутствии явной или детерминированной обложки.
   * @param controller active controller instance / активный контроллер
   * @param revision mount revision guarding stale responses / ревизия для отбрасывания устаревших ответов
   */
  protected async resolveAsyncPoster(controller: VideoController, revision: number): Promise<void> {
    if (!isDomRuntime() || isFilled(this.props.poster) || isFilled(this.props.image) || isFilled(this.resolvedPoster.value)) {
      return
    }

    const url = await controller.fetchPosterUrl()
    if (revision === this.mountRevision && this.mounted && isFilled(url)) {
      this.resolvedPoster.value = url
    }
  }

  /**
   * Re-resolves metadata and mounts live controller when running in DOM without active preview.
   *
   * Повторно разбирает метаданные и монтирует живой контроллер в DOM при отсутствии превью.
   */
  protected async reinitializeController(): Promise<void> {
    const revision = ++this.mountRevision
    this.resolveMetadataOnly()

    if (this.mounted && isDomRuntime() && this.controller?.isValid()) {
      void this.resolveAsyncPoster(this.controller, revision)
    }

    if (this.mounted && isDomRuntime() && this.hasSource() && !this.isPreviewActive.value && this.isControl()) {
      await this.mountLiveController()
    }
  }

  /**
   * Mounts the active controllable player into `playerElement`.
   *
   * Монтирует активный управляемый плеер в `playerElement`.
   */
  protected async mountLiveController(): Promise<void> {
    const revision = ++this.mountRevision
    const target = this.playerElement.value

    if (!isDomRuntime() || !target || !this.controller || !this.isControl()) {
      return
    }

    this.status.value = 'loading'
    await this.controller.mount(target)

    if (revision !== this.mountRevision) {
      return
    }

    if ((this.props.autoplay || this.props.modelPlaying || this.props.playing) && !this.props.disabled && !this.props.readonly && this.isPreviewActive.value === false) {
      await this.controller.play()
    }
  }

  /**
   * Binds all typed controller events and mirrors state into reactive refs and emits.
   *
   * Подписывается на все события контроллера и отражает состояние в реактивные ref и emits.
   * @param controller active controller instance / активный экземпляр контроллера
   */
  protected bindControllerEvents(controller: VideoController): void {
    this.unsubscribers = [
      controller.on('ready', (payload) => {
        this.status.value = payload.state.status
        this.currentTime.value = payload.state.currentTime
        this.duration.value = payload.state.duration
        this.buffered.value = payload.state.buffered
        this.volume.value = payload.state.volume
        this.muted.value = payload.state.muted
        this.playbackRate.value = payload.state.playbackRate
        this.loop.value = payload.state.loop
        this.fullscreen.value = payload.state.fullscreen
        this.errorData.value = payload.state.error
        this.emits?.('ready', payload)
      }),
      controller.on('play', (payload) => {
        this.status.value = 'playing'
        this.currentTime.value = payload.currentTime
        this.emits?.('play', payload)
        this.emitModelUpdate(() => {
          this.modelPlaying?.().emit(true)
        })
      }),
      controller.on('pause', (payload) => {
        this.status.value = 'paused'
        this.currentTime.value = payload.currentTime
        this.emits?.('pause', payload)
        this.emitModelUpdate(() => {
          this.modelPlaying?.().emit(false)
        })
      }),
      controller.on('stop', (payload) => {
        this.status.value = 'ready'
        this.currentTime.value = payload.currentTime
        this.emits?.('stop', payload)
        this.emitModelUpdate(() => {
          this.modelPlaying?.().emit(false)
          this.modelTime?.().emit(payload.currentTime)
        })
      }),
      controller.on('ended', (payload) => {
        this.status.value = 'ended'
        this.currentTime.value = payload.currentTime
        this.emits?.('ended', payload)
        this.emitModelUpdate(() => {
          this.modelPlaying?.().emit(false)
        })
      }),
      controller.on('buffering', (payload) => {
        if (payload.active) {
          if (this.status.value !== 'buffering') {
            this.statusBeforeBuffering = this.status.value
          }
          this.status.value = 'buffering'
        } else {
          this.status.value = this.controller?.isPlaying() ? 'playing' : this.statusBeforeBuffering
        }
        this.emits?.('buffering', payload)
      }),
      controller.on('timeupdate', (payload) => {
        this.currentTime.value = payload.currentTime
        this.duration.value = payload.duration
        this.buffered.value = payload.buffered
        this.emits?.('timeupdate', payload)
        this.emitModelUpdate(() => {
          this.modelTime?.().emit(payload.currentTime)
        })
      }),
      controller.on('durationchange', (payload) => {
        this.duration.value = payload.duration
        this.emits?.('durationchange', payload)
      }),
      controller.on('volumechange', (payload) => {
        this.volume.value = payload.volume
        this.muted.value = payload.muted
        this.emits?.('volumechange', payload)
        this.emitModelUpdate(() => {
          this.modelVolume?.().emit(payload.volume)
        })
      }),
      controller.on('mutechange', (payload) => {
        this.muted.value = payload.muted
        this.emits?.('mutechange', payload)
        this.emitModelUpdate(() => {
          this.modelMuted?.().emit(payload.muted)
        })
      }),
      controller.on('ratechange', (payload) => {
        this.playbackRate.value = payload.playbackRate
        this.emits?.('ratechange', payload)
      }),
      controller.on('seeked', (payload) => {
        this.currentTime.value = payload.currentTime
        this.emits?.('seeked', payload)
        this.emitModelUpdate(() => {
          this.modelTime?.().emit(payload.currentTime)
        })
      }),
      controller.on('statechange', (payload) => {
        this.status.value = payload.status
        this.emits?.('statechange', payload)
      }),
      controller.on('fullscreenchange', (payload) => {
        this.fullscreen.value = payload.fullscreen
        this.emits?.('fullscreenchange', payload)
      }),
      controller.on('error', (payload) => {
        this.status.value = 'error'
        this.errorData.value = payload.error
        this.emits?.('error', payload)
      })
    ]
  }

  /**
   * Unsubscribes and destroys current controller instance.
   *
   * Отписывается от событий и уничтожает текущий контроллер.
   */
  protected disposeController(): void {
    for (const unsubscribe of this.unsubscribers) {
      unsubscribe()
    }
    this.unsubscribers = []

    const activeController = this.controller
    this.controller = undefined
    if (activeController) {
      void activeController.destroy()
    }
  }

  /**
   * Runs a model emit while suppressing echo reactions in watchers.
   *
   * Выполняет emit модели с защитой от обратного срабатывания наблюдателей.
   * @param callback emit callback / функция отправки события
   */
  protected emitModelUpdate(callback: () => void): void {
    this.isSyncingModel = true
    try {
      callback()
    } finally {
      this.isSyncingModel = false
    }
  }
}
