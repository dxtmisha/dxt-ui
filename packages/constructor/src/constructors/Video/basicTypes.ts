import type { ConstrBind } from '@dxtmisha/functional'
import type {
  VideoCapabilities,
  VideoEmbedDescriptor,
  VideoParsedSource,
  VideoProviderName,
  VideoStatus
} from '@dxtmisha/video'
import type { VideoPropsBasic } from './props'

/** Video controls presentation mode / Режим отображения элементов управления видео */
export type VideoControlsMode = 'custom' | 'native' | 'none'

/** Supported aspect ratio presets for video stage / Поддерживаемые пресеты соотношения сторон сцены видео */
export type VideoAspectRatio = 'wide' | 'standard' | 'square' | 'vertical' | 'cinema' | 'auto'

/** Media scaling mode inside video stage / Режим масштабирования медиа внутри сцены видео */
export type VideoFit = 'contain' | 'cover'

/** Toolbar action key that can collapse into the overflow menu / Ключ действия панели, переносимого в меню переполнения */
export type VideoOverflowAction = 'stop' | 'mute' | 'playbackRate' | 'loop' | 'pictureInPicture' | 'fullscreen'

/**
 * Calculated responsive toolbar layout describing inline elements and overflow menu actions.
 *
 * Вычисленная адаптивная раскладка панели управления со списком видимых элементов и действий в меню.
 */
export type VideoControlsLayout = {
  /** Whether inline volume slider is shown / Отображается ли ползунок громкости в строке */
  readonly showVolumeSlider: boolean
  /** Whether formatted time readout is shown / Отображается ли счётчик времени в строке */
  readonly showTime: boolean
  /** Toolbar actions grouped into the overflow menu / Действия панели, сгруппированные в меню переполнения */
  readonly overflowActions: readonly VideoOverflowAction[]
}

/**
 * Unified reactive state and action bag exposed to video slots.
 *
 * Единый объект реактивного состояния и действий, передаваемый в слоты видео.
 */
export type VideoSlotData = {
  /** Current playback lifecycle status / Текущий статус жизненного цикла воспроизведения */
  status: VideoStatus
  /** Resolved provider identifier / Определённый идентификатор провайдера */
  provider?: VideoProviderName
  /** Parsed source metadata / Разобранные метаданные источника */
  info?: VideoParsedSource
  /** Whether programmatic control API is available / Доступен ли программный API управления */
  isControl: boolean
  /** Whether the player is ready / Готов ли плеер */
  isReady: boolean
  /** Whether playback is currently active / Идёт ли сейчас воспроизведение */
  isPlaying: boolean
  /** Whether playback is paused or idle / Поставлено ли воспроизведение на паузу */
  isPaused: boolean
  /** Whether playback has ended / Завершено ли воспроизведение */
  isEnded: boolean
  /** Whether video is loading or buffering / Загружается ли видео или буферизируется */
  isLoading: boolean
  /** Whether error state is active / Активно ли состояние ошибки */
  isError: boolean
  /** Whether source is empty / Отсутствует ли источник видео */
  isEmpty: boolean
  /** Whether preview poster facade is visible / Видима ли обложка-превью */
  isPreview: boolean
  /** Whether audio is muted / Отключён ли звук */
  isMuted: boolean
  /** Whether looping is enabled / Включён ли повтор */
  isLoop: boolean
  /** Whether fullscreen mode is active / Активен ли полноэкранный режим */
  isFullscreen: boolean
  /** Current playback time in seconds / Текущее время воспроизведения в секундах */
  currentTime: number
  /** Total duration in seconds / Общая длительность в секундах */
  duration: number
  /** Buffered end position in seconds / Позиция буферизации в секундах */
  buffered: number
  /** Current volume in [0, 1] / Текущая громкость в [0, 1] */
  volume: number
  /** Current playback speed multiplier / Текущая скорость воспроизведения */
  playbackRate: number
  /** Formatted current time string / Отформатированное текущее время */
  currentTimeFormatted: string
  /** Formatted duration string / Отформатированная длительность */
  durationFormatted: string
  /** Supported player capabilities / Поддерживаемые возможности управления */
  capabilities: VideoCapabilities
  /** Resolved embed descriptor / Дескриптор кода вставки */
  embedDescriptor?: VideoEmbedDescriptor
  /** Last error payload / Последняя ошибка */
  error?: unknown
  /** Starts playback / Запускает воспроизведение */
  play: () => Promise<void>
  /** Pauses playback / Ставит воспроизведение на паузу */
  pause: () => Promise<void>
  /** Stops playback / Останавливает воспроизведение */
  stop: () => Promise<void>
  /** Toggles play/pause / Переключает воспроизведение/паузу */
  toggle: () => Promise<void>
  /** Seeks playback to seconds / Перематывает воспроизведение на указанную секунду */
  seek: (seconds: number) => Promise<void>
  /** Sets volume in [0, 1] / Устанавливает громкость в [0, 1] */
  setVolume: (volume: number) => Promise<void>
  /** Sets mute flag / Устанавливает флаг без звука */
  setMuted: (muted: boolean) => Promise<void>
  /** Toggles mute state / Переключает звук */
  toggleMute: () => Promise<void>
  /** Sets playback rate / Устанавливает скорость воспроизведения */
  setPlaybackRate: (rate: number) => Promise<void>
  /** Cycles playback rate preset / Переключает следующую скорость воспроизведения */
  cyclePlaybackRate: () => Promise<void>
  /** Sets loop flag / Устанавливает флаг повтора */
  setLoop: (loop: boolean) => Promise<void>
  /** Toggles loop flag / Переключает повтор */
  toggleLoop: () => Promise<void>
  /** Toggles fullscreen mode / Переключает полноэкранный режим */
  toggleFullscreen: () => Promise<void>
  /** Toggles Picture-in-Picture mode / Переключает режим картинка-в-картинке */
  togglePictureInPicture: () => Promise<void>
  /** Reloads active video source / Перезагружает активный источник видео */
  reload: () => Promise<void>
}

/**
 * Component inclusion contract for embedding Video.
 *
 * Контракт подключения компонента для встраивания Video.
 */
export type VideoComponentInclude = {
  /** Video component configuration / Конфигурация компонента видео */
  video?: object
}

/**
 * Props inclusion contract for embedding Video inside another component.
 *
 * Контракт включения свойств для встраивания Video внутрь другого компонента.
 *
 * @template VideoPropsType - Video props type for typed attribute binding / Тип свойств видео для типизированной привязки
 */
export type VideoPropsInclude<
  VideoPropsType extends VideoPropsBasic = VideoPropsBasic
> = {
  /** Video source URL / URL источника видео */
  video?: string
  /** Additional attributes passed directly to the Video component / Дополнительные атрибуты, передаваемые компоненту Video */
  videoAttrs?: ConstrBind<VideoPropsType>
}
