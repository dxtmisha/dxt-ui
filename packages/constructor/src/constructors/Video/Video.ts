import { type Ref, ref } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type ConstrStyles,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName,
  isFilled
} from '@dxtmisha/functional'
import type {
  VideoCapabilities,
  VideoEmbedDescriptor,
  VideoEmbedOptions,
  VideoParsedSource,
  VideoProviderName,
  VideoStatus
} from '@dxtmisha/video'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'
import type { AriaList } from '../../types/ariaTypes'
import { ImageInclude } from '../Image'
import { ProgressInclude } from '../Progress'
import { SkeletonInclude } from '../Skeleton'
import { VideoControls } from './VideoControls'
import { VideoEngine } from './VideoEngine'
import { VideoKeyboard } from './VideoKeyboard'
import { VideoOverflow } from './VideoOverflow'
import { VideoTimeline } from './VideoTimeline'

import type { VideoSlotData } from './basicTypes'
import type { VideoPropsBasic } from './props'
import type {
  VideoComponents,
  VideoEmits,
  VideoExpose,
  VideoSlots
} from './types'

/**
 * Video dependency constructors type.
 *
 * Тип конструкторов зависимостей Video.
 */
export type VideoConstructors = {
  /** Controls helper constructor / Конструктор помощника панели управления */
  controls: typeof VideoControls
  /** Playback engine constructor / Конструктор движка воспроизведения */
  engine: typeof VideoEngine
  /** Poster image include constructor / Конструктор подключения обложки */
  image: typeof ImageInclude
  /** Keyboard shortcuts helper constructor / Конструктор горячих клавиш */
  keyboard: typeof VideoKeyboard
  /** Model loop synchronizer constructor / Конструктор синхронизатора модели повтора */
  modelLoop: typeof ModelInclude<boolean>
  /** Model muted synchronizer constructor / Конструктор синхронизатора модели беззвучного режима */
  modelMuted: typeof ModelInclude<boolean>
  /** Model playing synchronizer constructor / Конструктор синхронизатора модели воспроизведения */
  modelPlaying: typeof ModelInclude<boolean>
  /** Model time synchronizer constructor / Конструктор синхронизатора модели времени */
  modelTime: typeof ModelInclude<number>
  /** Model volume synchronizer constructor / Конструктор синхронизатора модели громкости */
  modelVolume: typeof ModelInclude<number>
  /** Responsive toolbar overflow constructor / Конструктор адаптивного переполнения панели */
  overflow: typeof VideoOverflow
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Text localization include constructor / Конструктор локализации текстов */
  text: typeof TextInclude
  /** Timeline scrubber helper constructor / Конструктор шкалы перемотки */
  timeline: typeof VideoTimeline
}

/**
 * Master logic orchestrator class for the Video component.
 *
 * Главный класс-оркестратор логики компонента Video.
 */
export class Video extends DesignLogicAbstract<
  HTMLDivElement,
  VideoComponents,
  VideoEmits,
  VideoSlots,
  VideoPropsBasic,
  VideoConstructors
> {
  /** Player mount target element ref / Ref целевого элемента монтирования плеера */
  readonly playerElement: Ref<HTMLDivElement | undefined> = ref<HTMLDivElement | undefined>()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<VideoConstructors> = {
    controls: {
      item: VideoControls,
      parameters: () => [
        this.props,
        () => this.i('engine'),
        () => this.i('text'),
        this.element
      ]
    },
    engine: {
      item: VideoEngine,
      parameters: () => [
        this.props,
        this.element,
        this.playerElement,
        () => this.i('modelLoop'),
        () => this.i('modelMuted'),
        () => this.i('modelPlaying'),
        () => this.i('modelTime'),
        () => this.i('modelVolume'),
        this.emits,
        () => Boolean(this.slots?.controls)
      ]
    },
    image: {
      item: ImageInclude,
      canCreate: () => this.hasPosterImage(),
      parameters: () => [
        () => ({
          image: this.props.image ?? this.props.poster ?? this.i('engine').resolvedPoster.value,
          imageAttrs: this.props.imageAttrs
        }),
        this.naming,
        this.components,
        undefined,
        () => ({
          tagImg: true,
          alt: this.props.title ?? '',
          onError: () => {
            if (!isFilled(this.props.image) && !isFilled(this.props.poster)) {
              this.i('engine').clearResolvedPoster()
            }
          }
        })
      ]
    },
    keyboard: {
      item: VideoKeyboard,
      parameters: () => [
        this.props,
        () => this.i('engine')
      ]
    },
    modelLoop: {
      item: ModelInclude<boolean>,
      parameters: () => ['loop', this.emits]
    },
    modelMuted: {
      item: ModelInclude<boolean>,
      parameters: () => ['muted', this.emits]
    },
    modelPlaying: {
      item: ModelInclude<boolean>,
      parameters: () => ['playing', this.emits]
    },
    modelTime: {
      item: ModelInclude<number>,
      parameters: () => ['time', this.emits]
    },
    modelVolume: {
      item: ModelInclude<number>,
      parameters: () => ['volume', this.emits]
    },
    overflow: {
      item: VideoOverflow,
      parameters: () => [
        this.props,
        this.element,
        () => this.i('engine'),
        () => this.i('controls'),
        () => this.i('text')
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      parameters: () => [
        this.props,
        this.naming,
        ['classBackground']
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [
        this.props
      ]
    },
    timeline: {
      item: VideoTimeline,
      parameters: () => [
        this.props,
        () => this.i('engine'),
        () => this.i('text')
      ]
    }
  }

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param element root element ref / ref корневого элемента
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors optional DI constructor overrides / опциональные переопределения конструкторов
   */
  constructor(
    props: Readonly<VideoPropsBasic>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<VideoComponents, VideoPropsBasic>,
    slots?: VideoSlots,
    emits?: ConstrEmit<VideoEmits>,
    constructors?: Partial<VideoConstructors>
  ) {
    super(props, element, naming, components, slots, emits, constructors)

    // Eagerly instantiate lifecycle engine, controls timer manager, and resize overflow tracker
    this.i('engine')
    this.i('controls')
    this.i('overflow')
  }

  /**
   * ARIA attributes for the root video region.
   *
   * ARIA-атрибуты для корневой области видео.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    const label = this.props.ariaLabel ?? this.props.title ?? this.i('text').video

    return {
      ...AriaStaticInclude.role('region'),
      ...AriaStaticInclude.label(label),
      ...AriaStaticInclude.busy(this.isLoading()),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled)),
      ...AriaStaticInclude.readonly(Boolean(this.props.readonly))
    }
  }

  /**
   * Root element bindings including accessibility, focus, keyboard, and pointer handlers.
   *
   * Привязки корневого элемента, включая доступность, фокус, клавиатуру и события указателя.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    const controls = this.i('controls')
    const keyboard = this.i('keyboard')

    return {
      ...this.aria,
      'data-video-hidden': (this.isCustomControlsShown() && !controls.isControlsShown()) ? '' : undefined,
      'tabindex': this.props.disabled ? -1 : (this.props.tabindex ?? 0),
      'onKeydown': keyboard.onKeydown,
      'onKeydownCapture': controls.onKeydownCapture,
      'onPointerenter': controls.onPointerEnter,
      'onPointermove': controls.onPointerMove,
      'onPointerdown': controls.onPointerDown,
      'onPointerup': controls.onPointerUp,
      'onPointercancel': controls.onPointerUp,
      'onPointerleave': controls.onPointerLeave,
      'onWheelPassiveCapture': controls.show
    }
  }

  /**
   * Internal dynamic CSS classes not declared in `properties.json`.
   *
   * Внутренние динамические CSS-классы, не описанные в `properties.json`.
   * @returns dynamic classes map / карта динамических классов
   */
  get classes(): ConstrClassObject {
    const engine = this.i('engine')
    const controls = this.i('controls')
    const skeleton = this.i('skeleton')

    return {
      [this.naming.getStatusClass('playing')]: engine.isPlaying.value,
      [this.naming.getStatusClass('paused')]: engine.isPaused.value && !this.isEmpty() && !this.isError(),
      [this.naming.getStatusClass('ended')]: engine.isEnded.value,
      [this.naming.getStatusClass('loading')]: this.isLoading(),
      [this.naming.getStatusClass('error')]: this.isError(),
      [this.naming.getStatusClass('empty')]: this.isEmpty(),
      [this.naming.getStatusClass('preview')]: this.isPreview(),
      [this.naming.getStatusClass('embed')]: this.isEmbedMode(),
      [this.naming.getStatusClass('fullscreen')]: engine.fullscreen.value,
      [this.naming.getStatusClass('controlsVisible')]: this.isCustomControlsShown() && controls.isControlsShown(),
      [this.naming.getStatusClass('controlsHidden')]: this.isCustomControlsShown() && !controls.isControlsShown(),
      [this.naming.getStatusClass('muted')]: engine.muted.value,
      [this.naming.getStatusClass('skeleton')]: this.isSkeletonActive(),
      ...skeleton.classes
    }
  }

  /**
   * Dynamic CSS variable styles for timeline progress and buffering.
   *
   * Динамические CSS-переменные прогресса и буферизации.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    const timeline = this.i('timeline')

    return {
      [`--${this.naming.getName()}-sys-progress`]: `${timeline.progressPercent}%`,
      [`--${this.naming.getName()}-sys-buffered`]: `${timeline.bufferedPercent}%`
    }
  }

  /**
   * Current playback lifecycle status.
   *
   * Текущий статус жизненного цикла воспроизведения.
   * @returns playback status / статус воспроизведения
   */
  get status(): VideoStatus {
    return this.i('engine').status.value
  }

  /**
   * Resolved provider identifier.
   *
   * Определённый идентификатор провайдера.
   * @returns provider identifier / идентификатор провайдера
   */
  get provider(): VideoProviderName | undefined {
    return this.i('engine').providerName.value
  }

  /**
   * Parsed source metadata.
   *
   * Разобранные метаданные источника.
   * @returns parsed metadata / разобранные метаданные
   */
  get info(): VideoParsedSource | undefined {
    return this.i('engine').parsedInfo.value
  }

  /**
   * Active player capabilities.
   *
   * Активные возможности управления плеером.
   * @returns capabilities object / объект возможностей
   */
  get capabilities(): VideoCapabilities {
    return this.i('engine').capabilitiesData.value
  }

  /**
   * Resolved embed descriptor for iframe/video fallback insertion.
   *
   * Дескриптор HTML-вставки для iframe/video.
   * @returns embed descriptor / дескриптор вставки
   */
  get embedDescriptor(): VideoEmbedDescriptor | undefined {
    return this.i('engine').embedDescriptor.value
  }

  /**
   * Unified reactive state and action bag passed to slots.
   *
   * Единый объект состояния и действий, передаваемый в слоты.
   * @returns slot data object / объект данных слотов
   */
  get slotData(): VideoSlotData {
    const engine = this.i('engine')
    const controls = this.i('controls')
    const timeline = this.i('timeline')

    return {
      status: engine.status.value,
      provider: engine.providerName.value,
      info: engine.parsedInfo.value,
      isControl: engine.isControl(),
      isReady: engine.isReady.value,
      isPlaying: engine.isPlaying.value,
      isPaused: engine.isPaused.value,
      isEnded: engine.isEnded.value,
      isLoading: this.isLoading(),
      isError: this.isError(),
      isEmpty: this.isEmpty(),
      isPreview: this.isPreview(),
      isMuted: engine.muted.value,
      isLoop: engine.loop.value,
      isFullscreen: engine.fullscreen.value,
      currentTime: engine.currentTime.value,
      duration: engine.duration.value,
      buffered: engine.buffered.value,
      volume: engine.volume.value,
      playbackRate: engine.playbackRate.value,
      currentTimeFormatted: timeline.currentTimeFormatted,
      durationFormatted: timeline.durationFormatted,
      capabilities: engine.capabilitiesData.value,
      embedDescriptor: engine.embedDescriptor.value,
      error: engine.errorData.value,
      play: engine.play,
      pause: engine.pause,
      stop: engine.stop,
      toggle: engine.toggle,
      seek: engine.seek,
      setVolume: engine.setVolume,
      setMuted: engine.setMuted,
      toggleMute: engine.toggleMute,
      setPlaybackRate: engine.setPlaybackRate,
      cyclePlaybackRate: controls.cyclePlaybackRate,
      setLoop: engine.setLoop,
      toggleLoop: engine.toggleLoop,
      toggleFullscreen: engine.toggleFullscreen,
      togglePictureInPicture: engine.togglePictureInPicture,
      reload: engine.reload
    }
  }

  /**
   * Public exposed API returned by `VideoDesign.initExpose()`.
   *
   * Публичный экспортируемый API, возвращаемый `VideoDesign.initExpose()`.
   * @returns exposed object / экспортируемый объект
   */
  get expose(): VideoExpose {
    const engine = this.i('engine')

    return {
      status: engine.status,
      isReady: engine.isReady,
      isControl: engine.hasControl,
      isPlaying: engine.isPlaying,
      currentTime: engine.currentTime,
      duration: engine.duration,
      buffered: engine.buffered,
      volume: engine.volume,
      muted: engine.muted,
      playbackRate: engine.playbackRate,
      loop: engine.loop,
      fullscreen: engine.fullscreen,
      provider: engine.providerName,
      info: engine.parsedInfo,
      capabilities: engine.capabilitiesData,
      play: engine.play,
      pause: engine.pause,
      stop: engine.stop,
      toggle: engine.toggle,
      seek: engine.seek,
      setVolume: engine.setVolume,
      mute: engine.mute,
      unmute: engine.unmute,
      setMuted: engine.setMuted,
      setPlaybackRate: engine.setPlaybackRate,
      setLoop: engine.setLoop,
      requestFullscreen: engine.requestFullscreen,
      exitFullscreen: engine.exitFullscreen,
      requestPictureInPicture: engine.requestPictureInPicture,
      exitPictureInPicture: engine.exitPictureInPicture,
      reload: engine.reload,
      getEmbedCode: (options?: VideoEmbedOptions) => engine.getEmbedCode(options),
      getEmbedDescriptor: (options?: VideoEmbedOptions) => engine.getEmbedDescriptor(options)
    }
  }

  /**
   * Checks whether source is absent.
   *
   * Проверяет, отсутствует ли источник видео.
   * @returns true if empty / true, если источник пуст
   */
  isEmpty(): boolean {
    return !this.i('engine').hasSource()
  }

  /**
   * Checks whether error state is active.
   *
   * Проверяет, активно ли состояние ошибки.
   * @returns true if error / true, если ошибка
   */
  isError(): boolean {
    return Boolean(this.props.error) || this.i('engine').status.value === 'error'
  }

  /**
   * Checks whether loading or buffering state is active.
   *
   * Проверяет, активно ли состояние загрузки или буферизации.
   * @returns true if loading / true, если загрузка
   */
  isLoading(): boolean {
    return ProgressInclude.is(this.props) || this.i('engine').isBuffering.value
  }

  /**
   * Checks whether preview poster facade should be displayed.
   *
   * Проверяет, должна ли отображаться обложка-превью.
   * @returns true when preview facade is visible / true, если превью видимо
   */
  isPreview(): boolean {
    return !this.isEmpty() && !this.isError() && this.i('engine').isPreviewActive.value
  }

  /**
   * Checks whether embed fallback mode is active (`!isControl()`).
   *
   * Проверяет, активен ли режим резервной вставки (`!isControl()`).
   * @returns true when embed fallback should render / true, если нужен резервный вывод
   */
  isEmbedMode(): boolean {
    return !this.isEmpty() && !this.isError() && !this.isPreview() && !this.i('engine').isControl()
  }

  /**
   * Checks whether custom controls bar should render in DOM.
   * Uses the built-in custom toolbar for direct HTML5 video files, while third-party video hostings
   * use their standard native player controls unless an explicit `controls` slot is passed.
   *
   * Проверяет, нужно ли рендерить пользовательскую панель управления.
   * Использует встроенную кастомную панель для прямых HTML5-видеофайлов, а для сторонних хостингов
   * применяет их стандартные контролы, если не передан явный слот `controls`.
   * @returns true when custom controls are active / true, если активна пользовательская панель
   */
  isCustomControlsShown(): boolean {
    const engine = this.i('engine')

    return (
      !this.isEmpty()
      && !this.isError()
      && !this.isPreview()
      && this.props.showControls !== false
      && this.props.controlsMode === 'custom'
      && engine.isControl()
      && (engine.isDirect() || Boolean(this.slots?.controls))
    )
  }

  /**
   * Checks whether skeleton loading state is active.
   *
   * Проверяет, активен ли режим скелетона.
   * @returns true when skeleton is active / true, если скелетон активен
   */
  isSkeletonActive(): boolean {
    return Boolean(this.props.isSkeleton) || this.i('skeleton').isSkeleton()
  }

  /**
   * Returns whether a poster image prop, explicit URL, or auto-resolved provider cover is configured.
   *
   * Возвращает, задан ли постер, явный URL или автоматически определённая обложка провайдера.
   * @returns true when poster image exists / true, если изображение задано
   */
  hasPosterImage(): boolean {
    return ImageInclude.is(this.props)
      || isFilled(this.props.poster)
      || isFilled(this.i('engine').resolvedPoster.value)
  }

  /**
   * Returns readable error text fallback.
   *
   * Возвращает текст ошибки с локализованным значением по умолчанию.
   * @returns error message string / текст ошибки
   */
  getErrorText(): string {
    return this.props.errorMessage ?? this.i('text').videoError ?? ''
  }

  /**
   * Returns empty state text fallback.
   *
   * Возвращает текст пустого состояния.
   * @returns empty state text / текст пустого состояния
   */
  getEmptyText(): string {
    return this.i('text').videoEmpty ?? ''
  }
}
